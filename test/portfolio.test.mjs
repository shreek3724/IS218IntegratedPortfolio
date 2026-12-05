import assert from 'node:assert/strict'
import { once } from 'node:events'
import { after, before, test } from 'node:test'
import { chromium, devices } from 'playwright'
import { serve } from 'vitepress'

let base
let browser
let server

before(async () => {
  const preview = await serve({ root: 'docs', port: 0 })
  server = preview.server
  if (!server.listening) await once(server, 'listening')
  base = `http://localhost:${server.address().port}/IS218IntegratedPortfolio/`
  browser = await chromium.launch({ executablePath: process.env.BROWSER_BIN })
})
after(async () => {
  await browser?.close()
  server?.close()
})

async function openPortfolio(t, options) {
  const page = await browser.newPage(options)
  page.setDefaultTimeout(5000)
  t.after(() => page.close())
  await page.goto(base)
  return page
}

async function expectFocus(page, target) {
  await target.and(page.locator(':focus')).waitFor()
}

async function keyNavigation(page, key, destination, heading) {
  await Promise.all([page.waitForURL(base + destination), page.keyboard.press(key)])
  await expectFocus(page, heading)
}

test('keyboard shortcuts follow the main navigation and preserve native link activation', async t => {
  const page = await openPortfolio(t)
  await page.keyboard.press('ArrowLeft')
  assert.equal(page.url(), base)

  await keyNavigation(page, 'Enter', '#work', page.locator('#work'))
  await keyNavigation(page, 'ArrowRight', '#about', page.locator('#about'))
  await keyNavigation(page, 'Enter', '#contact', page.locator('#contact'))
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  assert.equal(page.url(), base + '#contact')
  await keyNavigation(page, 'ArrowLeft', '#about', page.locator('#about'))

  const work = page.getByRole('link', { name: 'See my work' })
  await work.focus()
  await page.keyboard.press('ArrowRight')
  assert.equal(page.url(), base + '#about')
  await keyNavigation(page, 'Enter', '#work', page.locator('#work'))
})

test('Back to Top shares the primary action styling and returns focus on keyboard activation', async t => {
  const page = await openPortfolio(t)
  const button = page.getByRole('button', { name: 'Back to Top' })
  assert.equal(await button.count(), 0)
  const work = page.getByRole('link', { name: 'See my work' })
  await page.locator('#work').scrollIntoViewIfNeeded()
  await button.waitFor()

  const style = element => {
    const css = getComputedStyle(element)
    return [css.height, css.padding, css.borderRadius, css.backgroundColor, css.font]
  }
  assert.deepEqual(await button.evaluate(style), await work.evaluate(style))
  await button.focus()
  await page.keyboard.press('Enter')
  await button.waitFor({ state: 'hidden' })
  await page.waitForFunction(() => scrollY === 0)
  await expectFocus(page, page.locator('h1'))
})

test('Back to Top fits the mobile viewport and honors reduced motion', async t => {
  const page = await openPortfolio(t, { ...devices['iPhone 13'], reducedMotion: 'reduce' })
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight))
  const button = page.getByRole('button', { name: 'Back to Top' })
  await button.waitFor()
  const { x, y, width, height } = await button.boundingBox()
  const viewport = page.viewportSize()
  assert.ok(x >= 0 && x + width <= viewport.width && y >= 0 && y + height <= viewport.height)
  await page.evaluate(() => {
    const original = window.scrollTo
    window.scrollTo = options => {
      window.backToTopBehavior = options.behavior
      original.call(window, options)
    }
  })
  await button.tap()
  assert.equal(await page.evaluate(() => scrollY), 0)
  assert.equal(await page.evaluate(() => window.backToTopBehavior), 'instant')
  await button.waitFor({ state: 'hidden' })
})


test('Tab and Shift+Tab reach the skip link, navigation, and contact links with visible focus', async t => {
  const page = await openPortfolio(t, { viewport: { width: 1298, height: 900 } })
  const skip = page.getByRole('link', { name: 'Skip to content' })
  await page.keyboard.press('Tab')
  await expectFocus(page, skip)
  await skip.press('Enter')
  await expectFocus(page, page.locator('main'))

  const wordmark = page.getByRole('link', { name: 'Shree K.' })
  await wordmark.focus()
  for (const name of ['Work', 'About', 'Contact']) {
    await page.keyboard.press('Tab')
    const link = page.getByRole('link', { name, exact: true })
    await expectFocus(page, link)
    assert.equal(await link.evaluate(node => node.matches(':focus-visible')), true)
  }
  await page.keyboard.press('Shift+Tab')
  await expectFocus(page, page.getByRole('link', { name: 'About', exact: true }))
  await page.keyboard.press('Tab')
  await keyNavigation(page, 'Enter', '#contact', page.locator('#contact'))
  for (const name of ['Contact me for my Resume!', 'LinkedIn', 'GitHub']) {
    await page.keyboard.press('Tab')
    const link = page.getByRole('link', { name, exact: true })
    await expectFocus(page, link)
    assert.equal(await link.evaluate(node => node.matches(':focus-visible')), true)
  }
})

test('mobile landing page fits narrow screens and touch opens each section', async t => {
  const page = await openPortfolio(t, { ...devices['iPhone 13'] })
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
  }

  for (const [label, hash] of [['See my work', 'work'], ['About', 'about'], ['Contact', 'contact']]) {
    await page.getByRole('link', { name: label, exact: true }).tap()
    await page.waitForURL(base + '#' + hash)
    await expectFocus(page, page.locator('#' + hash))
  }
})

test('landing assets load and contact links use their intended destinations', async t => {
  const page = await openPortfolio(t)
  for (const picture of await page.locator('.landing img').all()) {
    await picture.scrollIntoViewIfNeeded()
    await picture.evaluate(image => image.decode())
  }
  assert.equal(await page.getByRole('article').getByRole('link').count(), 0)
  const message = new URL(await page.getByRole('link', { name: 'GitHub' }).getAttribute('href'))
  assert.equal(message.origin, 'https://github.com')
  assert.equal(message.pathname, '/shreek3724/IS218IntegratedPortfolio/issues/new')
  assert.equal(message.searchParams.get('title'), 'Portfolio message')
  assert.match(message.searchParams.get('body'), /Write your message here/)
  assert.equal(await page.getByRole('link', { name: 'LinkedIn' }).getAttribute('href'),
    'https://www.linkedin.com/in/shreejitha-kanduri-36054b28a/')
  const request = new URL(await page.getByRole('link', { name: 'Contact me for my Resume!' }).getAttribute('href'))
  assert.equal(request.origin, 'https://github.com')
  assert.equal(request.pathname, '/shreek3724/IS218IntegratedPortfolio/issues/new')
  assert.equal(request.searchParams.get('title'), 'Portfolio request')
  assert.match(request.searchParams.get('body'), /request a copy of your portfolio and résumé/)
})
