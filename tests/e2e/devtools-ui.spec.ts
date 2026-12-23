import { expect, test } from '@playwright/test'

// The dev console was removed with the 2026-12-23 home page. This spec guards that it does not come back by accident.
test.describe('Dev console is not on the home page', () => {
  test('no console toggle, dialog or canvas is rendered', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('load')
    await expect(page.getByRole('button', { name: 'Toggle developer console' })).toHaveCount(0)
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect(page.locator('canvas')).toHaveCount(0)
  })
})
