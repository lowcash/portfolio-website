import { expect, test } from '@playwright/test'

// Easter-egg triggers were removed with the 2026-12-23 home page. Guard: pressing the old keys changes nothing.
test.describe('Easter-egg triggers are gone (desktop)', () => {
  test('typing the old key sequences leaves the page unchanged', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
    const before = await page.locator('body').innerHTML()
    for (const key of ['h', 'e', 'y', 'Enter', 'Escape']) {
      await page.keyboard.press(key)
    }
    await expect(page.locator('body')).toBeVisible()
    expect(await page.locator('body').innerHTML()).toBe(before)
  })
})
