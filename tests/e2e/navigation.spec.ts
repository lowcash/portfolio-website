import { expect, test } from '@playwright/test'

test.describe('Home navigation baseline', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
  })

  test('app bar links point at the sections they name', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'main' })
    await expect(nav.getByRole('link', { name: 'Apps' })).toHaveAttribute('href', '#apps')
    await expect(nav.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '#work')
    await expect(nav.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact')
  })

  test('the work link scrolls the work section into view', async ({ page }) => {
    await page.getByRole('navigation', { name: 'main' }).getByRole('link', { name: 'Work' }).click()
    await expect(page).toHaveURL(/#work$/)
    await expect(page.locator('#work')).toBeInViewport()
  })

  test('the about link scrolls the about section into view', async ({ page }) => {
    await page.getByRole('navigation', { name: 'main' }).getByRole('link', { name: 'About' }).click()
    await expect(page).toHaveURL(/#about$/)
    await expect(page.locator('#about')).toBeInViewport()
  })
})
