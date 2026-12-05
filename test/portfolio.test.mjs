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

  const work = page.getByRole('link', { name: 'All Projects' })
  await work.focus()
  await page.keyboard.press('ArrowRight')
  assert.equal(page.url(), base + '#about')
  await keyNavigation(page, 'Enter', '#work', page.locator('#work'))
})

test('Back to Top shares the primary action styling and returns focus on keyboard activation', async t => {
  const page = await openPortfolio(t)
  const button = page.getByRole('button', { name: 'Back to Top' })
  assert.equal(await button.count(), 0)
  const featuredAction = page.getByRole('link', { name: 'Try the Game!' })
  await page.evaluate(() => scrollTo(0, 400))
  await button.waitFor()

  const style = element => {
    const css = getComputedStyle(element)
    return [css.height, css.padding, css.borderRadius, css.backgroundColor, css.font]
  }
  assert.deepEqual(await button.evaluate(style), await featuredAction.evaluate(style))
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

  for (const [label, hash] of [['All Projects', 'work'], ['About', 'about'], ['Contact', 'contact']]) {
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
  assert.equal(await page.getByRole('article').getByRole('link').count(), 6)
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


test('Art Conservator landing image and arrow open the case study', async t => {
  const page = await openPortfolio(t)
  const project = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'Art Conservator' }) })
  const imageLink = project.getByRole('link', { name: 'View Art Conservator case study' })
  const arrow = project.getByRole('link', { name: 'View Art Conservator', exact: true })
  assert.equal(await imageLink.getAttribute('href'), '/IS218IntegratedPortfolio/art-conservator')
  assert.equal(await arrow.getAttribute('href'), await imageLink.getAttribute('href'))
  await imageLink.press('Enter')
  await page.waitForURL(base + 'art-conservator')
  await page.getByRole('heading', { level: 1, name: 'Art Conservator' }).waitFor()
  await page.locator('.art-intro h1 ~ .art-intro-grid + .art-preview').waitFor()
  await page.getByRole('link', { name: 'Work', exact: true }).click()
  await page.waitForURL(base + '#work')
  await expectFocus(page, page.locator('#work'))
  await page.getByRole('link', { name: 'View featured Art Conservator case study' }).click()
  await page.waitForURL(base + 'art-conservator')
})

test('Art Conservator fits narrow screens and its evidence links are keyboard reachable', async t => {
  const page = await openPortfolio(t, { ...devices['iPhone 13'] })
  const image = page.getByRole('link', { name: 'View Art Conservator case study' })
  await image.tap()
  await page.waitForURL(base + 'art-conservator')
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
  }
  for (const image of await page.locator('.art-study img').all()) {
    await image.scrollIntoViewIfNeeded()
    await image.evaluate(element => element.decode())
  }

  const destinations = [
    ['Try it out', 'https://shreek3724.github.io/IS218IntegratedGame/'],
    ['See the code', 'https://github.com/shreek3724/IS218IntegratedGame'],
    ['See the Tests', 'https://github.com/shreek3724/IS218IntegratedGame/blob/main/TEST-RESULTS.md'],
    ['See the Spec', 'https://github.com/shreek3724/IS218IntegratedGame/blob/main/SPECV4-Submission.md'],
    ['Closed issue #7', 'https://github.com/shreek3724/IS218IntegratedGame/issues/7']
  ]
  await page.getByRole('link', { name: 'Contact', exact: true }).focus()
  for (const [name, href] of destinations) {
    await page.keyboard.press('Tab')
    const link = page.getByRole('link', { name })
    await expectFocus(page, link)
    assert.equal(await link.evaluate(node => node.matches(':focus-visible')), true)
    assert.equal(await link.getAttribute('href'), href)
  }
  await page.keyboard.press('Tab')
  const moreProjects = page.getByRole('link', { name: 'See more projects' })
  await expectFocus(page, moreProjects)
  await page.keyboard.press('Enter')
  await page.waitForURL(base + '#work')
  await expectFocus(page, page.locator('#work'))
})

test('Try it out leaves the portfolio and opens the game on the same GitHub Pages host', async t => {
  const page = await browser.newPage()
  t.after(() => page.close())
  const host = 'https://shreek3724.github.io'
  const portfolioPath = '/IS218IntegratedPortfolio/'
  const gameUrl = host + '/IS218IntegratedGame/'

  // Serve the local build under the public origin so the router sees both sites as same-origin.
  await page.route(host + portfolioPath + '**', async route => {
    const url = new URL(route.request().url())
    const response = await route.fetch({ url: new URL(url.pathname + url.search, base).href })
    await route.fulfill({ response })
  })
  await page.route(host + '/IS218IntegratedGame/**', route => route.fulfill({
    contentType: 'text/html',
    body: '<h1>Art Conservator game</h1>'
  }))

  await page.goto(host + portfolioPath + 'art-conservator')
  const demo = page.getByRole('link', { name: 'Try it out' })
  await page.evaluate(() => scrollTo(0, 400))
  await page.getByRole('button', { name: 'Back to Top' }).waitFor({ timeout: 5000 })
  const [navigation] = await Promise.all([
    page.waitForRequest(request => request.isNavigationRequest() && request.url() === gameUrl, { timeout: 5000 }),
    demo.click()
  ])
  assert.equal(navigation.resourceType(), 'document')
  await page.getByRole('heading', { name: 'Art Conservator game' }).waitFor()
  assert.equal(page.url(), gameUrl)
})

test('Bench & Bolts image and arrow link to the case study', async t => {
  const page = await openPortfolio(t)
  const project = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'Bench & Bolts' }) })
  const image = project.getByRole('link', { name: 'View Bench & Bolts case study' })
  const arrow = project.getByRole('link', { name: 'View Bench & Bolts', exact: true })
  for (const link of [image, arrow]) {
    await link.click()
    await page.waitForURL(base + 'bench-bolts')
    await page.getByRole('heading', { level: 1, name: 'Bench & Bolts' }).waitFor()
    await page.getByRole('link', { name: 'See more projects' }).press('Enter')
    await page.waitForURL(base + '#work')
    await expectFocus(page, page.locator('#work'))
  }
})

test('Bench & Bolts fits mobile and its demo works by keyboard and touch', async t => {
  const page = await openPortfolio(t, { ...devices['iPhone 13'] })
  await page.getByRole('link', { name: 'View Bench & Bolts case study', exact: true }).tap()
  const caseUrl = base + 'bench-bolts'
  await page.waitForURL(caseUrl)
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
  }
  for (const picture of await page.locator('.bench-study img').all()) {
    await picture.scrollIntoViewIfNeeded()
    await picture.evaluate(element => element.decode())
  }

  const expected = [
    ['Try it out', 'https://apink634.github.io/is218-bench-bolt/'],
    ['See the code', 'https://github.com/apink634/is218-bench-bolt'],
    ['See the Tests', '/TEST-RESULTS.md'],
    ['Phase 1', '/pull/7'],
    ['Phase 2', '/pull/9'],
    ['See the SPEC & Planning', '/blob/main/BuildSpec.md'],
    ['AuthService.ts', '/src/lib/services/AuthService.ts'],
    ['RequestValidator.ts', '/src/lib/domain/RequestValidator.ts'],
    ['RequestService.ts', '/src/lib/services/RequestService.ts'],
    ['TEST-RESULTS.md', '/TEST-RESULTS.md'],
    ['Open evidence for browser and accessibility tests', '/tests/a11y/pages.spec.ts'],
    ['Open evidence for unit tests', '/src/lib'],
    ['Issue #20', '/issues/20']
  ]
  await page.getByRole('heading', { name: 'Closed GitHub Issue & Successful Retry' }).waitFor()
  const demoUrl = expected[0][1]
  await page.route(demoUrl, route => route.fulfill({
    contentType: 'text/html',
    body: '<h1>Bench &amp; Bolts demo</h1>'
  }))
  await page.getByRole('link', { name: 'Contact', exact: true }).focus()
  for (const [name, href] of expected) {
    const link = page.getByRole('link', { name, exact: true })
    await page.keyboard.press('Tab')
    await expectFocus(page, link)
    assert.equal(await link.evaluate(node => node.matches(':focus-visible')), true)
    const target = await link.getAttribute('href')
    assert.ok(href.startsWith('https:') ? target === href : target.endsWith(href))
  }

  const demo = page.getByRole('link', { name: 'Try it out' })
  await demo.press('Enter')
  await page.waitForURL(demoUrl)
  await page.getByRole('heading', { name: 'Bench & Bolts demo' }).waitFor()
  await page.goBack()
  await page.waitForURL(caseUrl)
  await demo.tap()
  await page.waitForURL(demoUrl)
})

test('CLI Calculator landing image and arrow open the case study', async t => {
  const page = await openPortfolio(t)
  const caseUrl = base + 'cli-calculator'
  const entryLinks = ['View CLI Calculator case study', 'View CLI Calculator']
  for (const name of entryLinks) {
    await page.getByRole('link', { name, exact: true }).click()
    await page.waitForURL(caseUrl)
    await page.getByRole('heading', { level: 1, name: 'CLI Calculator' }).waitFor()
    await page.getByRole('link', { name: 'See more projects' }).press('Enter')
    await page.waitForURL(base + '#work')
    await expectFocus(page, page.locator('#work'))
  }
})

test('CLI Calculator setup is keyboard and touch accessible and fits narrow screens', async t => {
  const page = await openPortfolio(t, { ...devices['iPhone 13'] })
  await page.getByRole('link', { name: 'View CLI Calculator case study', exact: true }).tap()
  const caseUrl = base + 'cli-calculator'
  await page.waitForURL(caseUrl)
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
  }
  const terminal = page.getByRole('img', { name: /Terminal showing the command add 12 8/ })
  await terminal.evaluate(image => image.decode())

  const repo = 'https://github.com/shreek3724/IS218DesignPatternsStatsCalculator'
  const links = [
    ['See the code', repo],
    ['See the Tests', '/tests'],
    ['Try it out', '#try-it-out']
  ]
  await page.getByRole('link', { name: 'Contact', exact: true }).focus()
  for (const [name, href] of links) {
    await page.keyboard.press('Tab')
    const link = page.getByRole('link', { name, exact: true })
    await expectFocus(page, link)
    assert.equal(await link.evaluate(node => node.matches(':focus-visible')), true)
    assert.ok((await link.getAttribute('href')).endsWith(href))
  }

  await keyNavigation(page, 'Enter', 'cli-calculator#try-it-out', page.locator('#try-it-out'))
  for (const [label, href] of [
    ['View repository', repo],
    ['prepare_command()', '/calculator/cli.py'],
    ['numeric_values()', '/calculator/validation.py'],
    ['CalculationFactory.create()', '/calculator/factory.py'],
    ['CalculatorSession.calculate()', '/calculator/session.py']
  ]) {
    await page.keyboard.press('Tab')
    const link = page.getByRole('link', { name: label, exact: true })
    await expectFocus(page, link)
    assert.ok((await link.getAttribute('href')).endsWith(href))
  }

  await page.goto(caseUrl)
  await page.getByRole('link', { name: 'Try it out', exact: true }).tap()
  await page.waitForURL(caseUrl + '#try-it-out')
  await expectFocus(page, page.locator('#try-it-out'))
  assert.match(await page.locator('.cli-example').innerText(), /Result: 20\.0000/)
})

test('Art Conservator leads the hero and the introduction clears its artwork', async t => {
  const page = await openPortfolio(t)
  for (const width of [1920, 1440, 1298, 1024, 761, 390, 320]) {
    await page.setViewportSize({ width, height: 900 })
    const clear = await page.evaluate(() => {
      const title = document.getElementById('landing-title')
      const art = document.querySelector('.landing-featured')
      const range = document.createRange()
      range.selectNodeContents(title)
      const text = range.getBoundingClientRect()
      const artwork = art.getBoundingClientRect()
      return text.right <= artwork.left || text.bottom <= artwork.top
    })
    assert.ok(clear, `Heading overlaps featured art at ${width}px`)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
  }

  const game = 'https://shreek3724.github.io/IS218IntegratedGame/'
  await page.route(game, route => route.fulfill({ contentType: 'text/html', body: '<h1>Art Conservator game</h1>' }))
  const [request] = await Promise.all([
    page.waitForRequest(request => request.url() === game && request.isNavigationRequest()),
    page.getByRole('link', { name: 'Try the Game!' }).click()
  ])
  assert.equal(request.resourceType(), 'document')
  await page.waitForURL(game)
})
