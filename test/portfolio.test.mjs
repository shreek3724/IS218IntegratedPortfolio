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

  await keyNavigation(page, 'Enter', 'projects', page.locator('h1'))
  await keyNavigation(page, 'ArrowRight', 'contact-resume#contact', page.locator('#contact'))
  await keyNavigation(page, 'Enter', 'contact-resume#resume', page.locator('#resume'))
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  assert.equal(page.url(), base + 'contact-resume#resume')
  await keyNavigation(page, 'ArrowLeft', 'contact-resume#contact', page.locator('#contact'))

  const home = page.getByRole('link', { name: 'About Me' })
  await home.focus()
  await page.keyboard.press('ArrowRight')
  assert.equal(page.url(), base + 'contact-resume#contact')
  await Promise.all([page.waitForURL(base), page.keyboard.press('Enter')])
})

test('Back to Top shares the Projects styling and returns focus on keyboard activation', async t => {
  const page = await openPortfolio(t)
  const button = page.getByRole('button', { name: 'Back to Top' })
  assert.equal(await button.count(), 0)
  const projects = page.locator('.about-links').getByRole('link', { name: 'Projects' })
  await projects.scrollIntoViewIfNeeded()
  await button.waitFor()

  const style = element => {
    const css = getComputedStyle(element)
    return [css.height, css.padding, css.borderRadius, css.backgroundColor, css.font]
  }
  assert.deepEqual(await button.evaluate(style), await projects.evaluate(style))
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
