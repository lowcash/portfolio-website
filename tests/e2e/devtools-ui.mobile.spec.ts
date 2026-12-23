import { expect, test } from '@playwright/test'

// The dev console was removed with the 2026-12-23 home page. Phone guard: no console toggle, and the app bar fits the width.
test.describe('Dev console is not on the home page (phone)', () => {
  test('no console toggle is rendered and the app bar fits a 390 px screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.waitForLoadState('load')
    await expect(page.getByRole('button', { name: 'Toggle developer console' })).toHaveCount(0)
    const bar = await page.locator('header.app-bar').boundingBox()
    expect(bar?.width ?? 0).toBeLessThanOrEqual(390)
  })
})
