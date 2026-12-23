import { expect, test } from '@playwright/test'

test.describe('Home navigation baseline', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
  })

  test('app bar links point at the sections they name', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'main' })
    await expect(nav.getByRole('link', { name: 'apps' })).toHaveAttribute('href', '#apps')
    await expect(nav.getByRole('link', { name: 'work' })).toHaveAttribute('href', '#work')
    await expect(nav.getByRole('link', { name: 'contact' })).toHaveAttribute('href', '#contact')
  })

  test('the work link scrolls the work section into view', async ({ page }) => {
    await page.getByRole('navigation', { name: 'main' }).getByRole('link', { name: 'work' }).click()
    await expect(page).toHaveURL(/#work$/)
    await expect(page.locator('#work')).toBeInViewport()
  })

  test('the breadcrumb brand link returns to the top of the page', async ({ page }) => {
    await page.locator('#contact').scrollIntoViewIfNeeded()
    await page.getByRole('navigation', { name: 'breadcrumb' }).getByRole('link', { name: 'lowcash.dev' }).click()
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(50)
  })
})
