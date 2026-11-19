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
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\//, (route) => route.abort())

  for (const route of ['/', '/products', '/contact', '/missing-page']) {
    const response = await page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded' })
    assert.equal(response?.status(), 200, `${route} should return the SPA document`)
    assert.equal(await page.locator('h1').count(), 1, `${route} should have one h1`)
    assert.equal(await page.locator('#primary-navigation a').count(), 3, `${route} should have three primary links`)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, `${route} should not overflow at desktop width`)
  }
  assert.equal(await page.locator('.site-footer .footer-heading').textContent(), 'Contact')
  assert.equal(await page.locator('.site-footer').getByText(/Business Email:/).count(), 1)
  assert.equal(await page.locator('.site-footer').getByText(/Company Address:/).count(), 1)

  await page.goto(`${baseUrl}/our-story`, { waitUntil: 'domcontentloaded' })
  await page.waitForURL(/\/contact#our-story$/)
  assert.equal(await page.locator('.contact-story-copy h1').textContent(), 'Our Story')
  await page.goto(`${baseUrl}/products/pet-toys`, { waitUntil: 'domcontentloaded' })
  await page.waitForURL(/\/products$/)
  assert.equal(await page.locator('.products-masthead h1').textContent(), 'BOBOTale')

  await page.goto(`${baseUrl}/products?category=toys`, { waitUntil: 'domcontentloaded' })
  assert.equal(await page.locator('.products-masthead h1').textContent(), 'BOBOTale')
  assert.equal(await page.locator('.products-masthead-tagline p').textContent(), 'Every Tale Begin with Love')
  assert.deepEqual(await page.locator('.products-banner-copy h2 span').allTextContents(), ['Original ideas for', 'everyday pet life'])
  assert.equal(await page.locator('.products-banner-copy h2 span').evaluateAll((lines) => lines.every((line) => line.getClientRects().length === 1)), true, 'product banner title should remain exactly two lines')
  assert.equal(await page.evaluate(() => {
    const filters = document.querySelector('.filter-shell')
    const banner = document.querySelector('.products-banner')
    return Boolean(filters && banner && (filters.compareDocumentPosition(banner) & Node.DOCUMENT_POSITION_FOLLOWING))
  }), true, 'product categories should appear above the banner')
  assert.equal(await page.locator('.product-card').count(), 4, 'Pet Toys filter should show the four reference products')
  assert.deepEqual(await page.locator('.product-price').allTextContents(), ['£12.99', '£8.99', '£9.99', '£9.99'])
  assert.equal(await page.locator('.products-banner-wave').count(), 0, 'product banner should not include the orange underline')
  assert.equal(await page.locator('.products-banner-copy p').textContent(), 'Fun, safe and engaging products for happier pets.')
  assert.equal(await page.locator('.products-banner > img').evaluate((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0), true, 'product banner should load')
  assert.equal(await page.locator('.product-card-media img').evaluateAll((images) => images.every((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0)), true, 'product images should load')
  assert.equal(await page.locator('.filter-button.active').textContent(), 'Pet Toys')
  const categoryCounts = { toys: 4, feeding: 4, living: 4, accessories: 4, 'daily-essentials': 4 }
  for (const [category, expectedCount] of Object.entries(categoryCounts)) {
    await page.goto(`${baseUrl}/products?category=${category}`, { waitUntil: 'domcontentloaded' })
    assert.equal(await page.locator('.product-card').count(), expectedCount, `${category} should match its four product slots`)
  }
  await page.goto(`${baseUrl}/products`, { waitUntil: 'domcontentloaded' })
  assert.equal(await page.locator('.product-card').count(), 20, 'All should contain the complete set of category products')

  await page.goto(`${baseUrl}/contact`, { waitUntil: 'domcontentloaded' })
  assert.equal(await page.locator('form').count(), 0, 'contact page should not include a submission form')
  assert.equal(await page.locator('.contact-list').count(), 1, 'contact channels should remain visible for later editing')
  assert.equal(await page.locator('.contact-list > div').count(), 5, 'contact page should retain five contact channels')
  assert.deepEqual(await page.locator('.contact-list dd').allTextContents(), ['Business email', 'Phone number', 'WeChat ID', 'WhatsApp number', 'Company address'])
  assert.equal(await page.locator('.factory-grid img').count(), 3, 'contact page should show three factory previews')
  assert.equal(await page.locator('.contact-envelope').evaluate((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0), true, 'contact envelope should load')
  assert.equal(await page.locator('.contact-story-copy .contact-heading-lockup').evaluate((heading) => getComputedStyle(heading, '::after').content !== 'none'), true, 'story ornament should be positioned from the full heading lockup')
  assert.equal(await page.locator('.contact-story-copy .contact-heading-lockup').evaluate((heading) => Number.parseFloat(getComputedStyle(heading, '::after').left) > 0), true, 'story ornament should shift to the right')
  assert.equal(await page.locator('.factory-heading .contact-heading-lockup h2').evaluate((heading) => Number.parseFloat(getComputedStyle(heading, '::after').width) < heading.getBoundingClientRect().width), true, 'factory underline should be shorter than the heading')
  assert.equal(await page.locator('.contact-info-grid .contact-heading-lockup h2').evaluate((heading) => Number.parseFloat(getComputedStyle(heading, '::after').left) === 0), true, 'contact underline should align to the heading left edge')
  assert.equal(await page.locator('.contact-story-copy h1').evaluate((heading) => getComputedStyle(heading, '::after').display === 'none'), true, 'story ornament should not be positioned from the h1 text')

  await page.goto(`${baseUrl}/products/not-a-product`, { waitUntil: 'domcontentloaded' })
  assert.equal(await page.locator('.products-masthead h1').textContent(), 'BOBOTale')

  for (const route of ['/', '/products', '/contact']) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded' })
    assert.doesNotMatch(await page.locator('body').innerText(), /placeholder|to be confirmed|catalog preview|being prepared|being verified/i, `${route} should not expose placeholder copy`)
  }

  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
  assert.equal(await page.locator('.home-hero h1').textContent(), 'Every Tale Begins with Love')
  assert.equal(await page.getByRole('link', { name: /our story/i }).count(), 0, 'home should not show Our Story buttons')
  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
  assert.equal(await page.locator('.category-card').count(), 5, 'home should expose five product category and attribute links')
  await page.locator('.category-card').first().click()
  await page.waitForURL(/\/products\?category=toys$/)
  assert.equal(await page.locator('.filter-button.active').textContent(), 'Pet Toys')
  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
  await page.locator('.category-card').last().click()
  await page.waitForURL(/\/products\?attribute=sustainable-choice$/)
  await page.locator('.catalog-empty').waitFor()
  assert.equal(await page.locator('.product-card').count(), 0, 'unverified sustainability filter should not claim matching products')
  assert.match(await page.locator('.catalog-empty').textContent(), /no products in this collection yet/i)

  for (const width of [1440, 1024, 768, 375]) {
    await page.setViewportSize({ width, height: width === 375 ? 812 : 900 })
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth),
      true,
      `home should not overflow at ${width}px`,
    )
    assert.equal(await page.locator('.home-hero h1').isVisible(), true, `hero title should be visible at ${width}px`)
    assert.equal(await page.locator('.home-hero h1').textContent(), 'Every Tale Begins with Love')
    assert.deepEqual(await page.locator('.hero-title-line').allTextContents(), ['Every Tale ', 'Begins with Love'])
    assert.equal(
      await page.locator('.hero-title-line').evaluateAll((lines) => lines.every((line) => {
        const range = document.createRange()
        range.selectNodeContents(line)
        return range.getClientRects().length === 1
      })),
      true,
      `hero title should remain exactly two visual lines at ${width}px`,
    )
    assert.equal(await page.locator('.home-hero .button.primary').isVisible(), true, `hero CTA should be visible at ${width}px`)
    assert.equal(await page.locator('.story-script').textContent(), 'Our Story')
    for (const selector of ['.hero-title-wave', '.hero-title-heart', '.story-paw-prints']) {
      assert.equal(
        await page.locator(selector).evaluate((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0),
        true,
        `${selector} should load at ${width}px`,
      )
    }
    assert.equal(await page.locator('.story-paw-prints').isVisible(), width > 1024, `paw print visibility should match ${width}px layout`)
    assert.equal(await page.locator('.product-card').count(), 4, `featured cards should be visible at ${width}px`)
    assert.equal(await page.locator('.product-price').count(), 0, `home featured cards should not gain product-page prices at ${width}px`)
    assert.equal(await page.locator('.category-card').count(), 5, `home should expose five category entries at ${width}px`)
    assert.equal(
      await page.locator('.category-card img').evaluateAll((images) => images.every((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0)),
      true,
      `category icons should load at ${width}px`,
    )
    await page.locator('.story-image-wrap img').scrollIntoViewIfNeeded()
    await page.waitForFunction(() => {
      const image = document.querySelector('.story-image-wrap img')
      return image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0
    })
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.screenshot({ path: `/tmp/bobotale-v03-${width}.png`, fullPage: width === 1440 || width === 375 })
    await page.locator('.site-footer').scrollIntoViewIfNeeded()
    assert.equal(await page.locator('.site-footer').isVisible(), true, `footer should be visible at ${width}px`)

    for (const route of ['/products', '/contact', '/missing-page']) {
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded' })
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth),
        true,
        `${route} should not overflow at ${width}px`,
      )
    }
  }

  assert.equal(await page.locator('.menu-button').isVisible(), true, 'mobile menu button should be visible')
  assert.equal(await page.locator('#primary-navigation').isVisible(), false, 'mobile navigation should start closed')
  await page.locator('.menu-button').click()
  assert.equal(await page.locator('#primary-navigation').isVisible(), true, 'mobile navigation should open')
  assert.equal(await page.locator('.menu-button').getAttribute('aria-expanded'), 'true')
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, 'home should not overflow at 375px')
  console.log('PASS: routes, headings, navigation, five category links, product prices, contact channels, category/attribute filters, 404, and 1440/1024/768/375 responsive checks.')
} finally {
  await browser.close()
}
