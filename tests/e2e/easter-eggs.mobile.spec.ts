import { expect, test } from '@playwright/test'

// Easter eggs were removed with the 2026-12-23 home page. Phone guard: the page has no hidden trigger elements.
test.describe('Easter eggs are not on the home page (phone)', () => {
  test('no easter-egg element is rendered at phone width', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.waitForLoadState('load')
    await expect(page.locator('[data-easter-egg], [data-egg]')).toHaveCount(0)
  })
})
