import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const scan = (page: import('@playwright/test').Page) =>
  new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze()

const blockingOf = (results: Awaited<ReturnType<typeof scan>>) =>
  results.violations.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')

test.describe('Automated accessibility scan', () => {
  test('home page has no serious or critical axe violations (wcag2a/aa + wcag22aa)', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('domcontentloaded')
    await expect(page.locator('main#main-content')).toBeVisible()

    const blocking = blockingOf(await scan(page))

    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([])
  })

  test('the dark theme has no serious or critical violations', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')
    await page.waitForLoadState('load')

    const blocking = blockingOf(await scan(page))

    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([])
  })

  test('the page after jumping to the contact section has no serious or critical violations either', async ({
    page,
  }) => {
    await page.goto('/')
    await page.waitForLoadState('load')
    await page.getByRole('navigation', { name: 'main' }).getByRole('link', { name: 'Contact' }).click()
    await expect(page.locator('#contact')).toBeInViewport()
    // text that is still fading in has no final contrast yet
    await expect(page.locator('[data-r][data-wait]')).toHaveCount(0)
    await expect
      .poll(() =>
        page.locator('[data-r]').evaluateAll((els) => els.every((el) => getComputedStyle(el).opacity === '1')),
      )
      .toBe(true)

    const blocking = blockingOf(await scan(page))

    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([])
  })
})
