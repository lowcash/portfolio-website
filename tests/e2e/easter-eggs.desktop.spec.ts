import { expect, test } from '@playwright/test'

// Easter eggs were removed with the 2026-12-23 home page. Guard: the page has no hidden trigger elements.
test.describe('Easter eggs are not on the home page (desktop)', () => {
  test('no easter-egg element is rendered', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
    await expect(page.locator('[data-easter-egg], [data-egg]')).toHaveCount(0)
  })
})
