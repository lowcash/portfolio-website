import { expect, test } from '@playwright/test'

// The dev console was removed with the 2026-12-23 home page. Desktop guard: the app bar stays the only chrome at the top.
test.describe('Dev console is not on the home page (desktop)', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
  })

  test('the app bar is the only top chrome and no console toggle is rendered', async ({ page }) => {
    await expect(page.locator('header.app-bar')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Toggle developer console' })).toHaveCount(0)
  })
})
