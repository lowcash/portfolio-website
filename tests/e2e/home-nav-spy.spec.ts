import { type Page, expect, test } from '@playwright/test'

// The top bar follows the section in view, blocks enter once, and the mail address only gets a line on hover.
const NAV_TARGETS = ['apps', 'work', 'about', 'contact'] as const

const current = (page: Page) =>
  page.locator('.pf-bar a[aria-current]').evaluateAll((els) => els.map((el) => el.getAttribute('href')))

test.describe('Home motion and navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('load')
  })

  test('the bar marks the section in view while scrolling down and back up', async ({ page }) => {
    expect(await current(page)).toEqual([])

    for (const id of [...NAV_TARGETS, ...NAV_TARGETS.toReversed()]) {
      await page.locator(`#${id}`).evaluate((el) => el.scrollIntoView({ behavior: 'instant', block: 'start' }))
      await expect.poll(() => current(page)).toEqual([`#${id}`])
    }

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await expect.poll(() => current(page)).toEqual([])
  })

  test('a click in the bar marks the section it names, also on a tall screen', async ({ page }) => {
    const { width } = page.viewportSize()!
    for (const height of [800, 1100]) {
      await page.setViewportSize({ width, height })
      for (const id of NAV_TARGETS.toReversed()) {
        await page.locator(`.pf-bar a[href="#${id}"]`).click()
        await expect.poll(() => current(page)).toEqual([`#${id}`])
      }
    }
  })

  test('blocks wait below the screen and show themselves once they are reached', async ({ page }) => {
    const about = page.locator('#about [data-r]').first()
    await expect(about).toHaveCSS('opacity', '0')

    await page.locator('#contact').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
    await expect(about).toHaveCSS('opacity', '1')
    await expect(page.locator('[data-r][data-wait]')).toHaveCount(0)
  })

  test('the mail address keeps its colour on hover and only gets a line', async ({ page, isMobile }) => {
    test.skip(isMobile, 'no hover on touch')
    const mail = page.locator('.pf-mail')
    await mail.scrollIntoViewIfNeeded()
    const look = () =>
      mail.evaluate((el) => {
        const { color, backgroundColor, opacity, fontWeight } = getComputedStyle(el)
        return { color, backgroundColor, opacity, fontWeight }
      })
    const line = () => mail.evaluate((el) => getComputedStyle(el, '::after').transform)

    const before = await look()
    expect(await line()).toBe('matrix(0, 0, 0, 1, 0, 0)')
    await mail.hover()
    await expect.poll(line).toBe('none')
    expect(await look()).toEqual(before)
  })
})
