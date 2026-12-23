import { expect, test } from '@playwright/test'

test.describe('SEO outputs', () => {
  test('homepage exposes canonical, social, manifest and Person metadata', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('load')

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://132-226-195-7.sslip.io')
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', '/manifest.webmanifest')
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image')
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /^https:\/\/132-226-195-7\.sslip\.io\/opengraph-image(\?.+)?$/,
    )
    await expect(page.locator('meta[name="mobile-web-app-capable"]')).toHaveAttribute('content', 'yes')
    await expect(page.locator('meta[name="apple-mobile-web-app-title"]').first()).toHaveAttribute(
      'content',
      'lowcash.dev',
    )

    const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}')
    expect(jsonLd['@type']).toBe('Person')
    expect(jsonLd.url).toBe('https://132-226-195-7.sslip.io')
    expect(jsonLd.sameAs).toContain('https://github.com/lowcash')
  })

  test('robots.txt and sitemap.xml use the canonical production URL', async ({ request }) => {
    const robotsResponse = await request.get('/robots.txt')
    expect(robotsResponse.ok()).toBe(true)
    expect(await robotsResponse.text()).toContain('Sitemap: https://132-226-195-7.sslip.io/sitemap.xml')

    const sitemapResponse = await request.get('/sitemap.xml')
    expect(sitemapResponse.ok()).toBe(true)
    const sitemapBody = await sitemapResponse.text()
    expect(sitemapBody).toContain('<loc>https://132-226-195-7.sslip.io</loc>')
    expect(sitemapBody).not.toContain('changefreq')
  })
})
