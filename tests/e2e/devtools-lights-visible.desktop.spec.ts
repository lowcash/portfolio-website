import { expect, test } from '@playwright/test'

// The light orbs and their console sliders were removed with the 2026-12-23 home page. Guard: none is rendered.
test.describe('Light orbs are not on the home page', () => {
  test('no orb canvas and no orb slider are rendered', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
    await expect(page.locator('canvas')).toHaveCount(0)
    await expect(page.getByRole('slider', { name: /orb/i })).toHaveCount(0)
  })
})
