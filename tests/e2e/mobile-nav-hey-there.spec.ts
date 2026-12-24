import { expect, test } from '@playwright/test'

// The phone app bar: its links stay visible and reach their sections.
test.describe('Phone app bar', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.waitForLoadState('load')
  })

  test('the app bar links are visible on a phone', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'main' })
    await expect(nav.getByRole('link', { name: 'Apps' })).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Work' })).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Contact' })).toBeVisible()
  })

  test('tapping contact scrolls to the contact section', async ({ page }) => {
    await page.getByRole('navigation', { name: 'main' }).getByRole('link', { name: 'Contact' }).click()
    await expect(page.locator('#contact')).toBeInViewport()
  })
})
