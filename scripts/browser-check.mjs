import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const baseUrl = process.env.PREVIEW_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--no-proxy-server'],
})

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })

  for (const route of ['/', '/our-story', '/products', '/contact', '/products/toy-collection-preview']) {
    const response = await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' })
    assert.equal(response?.status(), 200, `${route} should return the SPA document`)
    assert.equal(await page.locator('h1').count(), 1, `${route} should have one h1`)
    assert.equal(await page.locator('#primary-navigation a').count(), 4, `${route} should have four primary links`)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, `${route} should not overflow at desktop width`)
  }

  await page.goto(`${baseUrl}/products?category=toys`, { waitUntil: 'networkidle' })
  assert.equal(await page.locator('.product-card').count(), 1, 'category filter should show one preview card')
  assert.equal(await page.locator('.filter-button.active').textContent(), 'Toys')

  await page.goto(`${baseUrl}/contact`, { waitUntil: 'networkidle' })
  assert.equal(await page.getByRole('button', { name: 'Sending service not enabled' }).isDisabled(), true)
  assert.match(await page.locator('#form-status').textContent(), /not yet connected/i)

  await page.goto(`${baseUrl}/products/not-a-product`, { waitUntil: 'networkidle' })
  assert.match(await page.locator('h1').textContent(), /wandered away/i)

  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto(baseUrl, { waitUntil: 'networkidle' })
  assert.equal(await page.locator('.menu-button').isVisible(), true, 'mobile menu button should be visible')
  assert.equal(await page.locator('#primary-navigation').isVisible(), false, 'mobile navigation should start closed')
  await page.locator('.menu-button').click()
  assert.equal(await page.locator('#primary-navigation').isVisible(), true, 'mobile navigation should open')
  assert.equal(await page.locator('.menu-button').getAttribute('aria-expanded'), 'true')
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, 'home should not overflow at 375px')
  await page.screenshot({ path: '/tmp/bobotale-mobile-preview.png', fullPage: false })

  console.log('PASS: routes, headings, navigation, filters, disabled form, 404, and 375px mobile menu/overflow.')
} finally {
  await browser.close()
}
