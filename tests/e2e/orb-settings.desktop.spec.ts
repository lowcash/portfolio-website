import { expect, test } from '@playwright/test'

// The orb settings were removed with the 2026-12-23 home page. Guard: no orb settings control is rendered.
test.describe('Orb settings are not on the home page (desktop)', () => {
  test('no orb preset, size or speed control is rendered', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
    await expect(page.getByRole('slider')).toHaveCount(0)
    await expect(page.getByRole('button', { name: /preset/i })).toHaveCount(0)
  })
})
