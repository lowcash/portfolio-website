import { expect, test } from '@playwright/test'

// The lights and the animated hero were removed with the 2026-12-23 home page. The current hero is static text and two actions.
test.describe('Hero on the home page', () => {
  test('the hero heading and both actions are visible on first paint', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
    await expect(page.locator('.pf-hero h1')).toHaveText('Lukáš Machala')
    await expect(page.locator('.pf-hero__actions a')).toHaveCount(2)
    await expect(page.locator('canvas')).toHaveCount(0)
  })
})
