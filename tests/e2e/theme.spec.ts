import { expect, test } from '@playwright/test'

const DARK = 'rgb(16, 18, 20)'
const LIGHT = 'rgb(255, 255, 255)'

const background = (page: import('@playwright/test').Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor)

test.describe('Theme', () => {
  test('follows the system preference until the toggle is used', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')
    expect(await background(page)).toBe(DARK)
    await expect(page.getByRole('button', { name: 'Light theme' })).toBeVisible()

    await page.emulateMedia({ colorScheme: 'light' })
    expect(await background(page)).toBe(LIGHT)
    await expect(page.getByRole('button', { name: 'Dark theme' })).toBeVisible()
  })

  test('the toggle overrides the system and the choice survives a reload', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto('/')
    await page.waitForLoadState('load')
    await page.getByRole('button', { name: 'Dark theme' }).click()
    expect(await background(page)).toBe(DARK)

    await page.reload()
    expect(await background(page)).toBe(DARK)

    await page.emulateMedia({ colorScheme: 'dark' })
    await page.getByRole('button', { name: 'Light theme' }).click()
    expect(await background(page)).toBe(LIGHT)
  })
})
