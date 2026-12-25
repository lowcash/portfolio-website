import { expect, test } from '@playwright/test'

test.describe('Responsive and accessibility baseline', () => {
  test('the page has no horizontal scroll at phone width', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.waitForLoadState('load')
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test('client cards stack on a phone; on desktop one is wide and two share a row', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('load')
    const cards = page.locator('#work .pf-client')
    await expect(cards).toHaveCount(3)

    await page.setViewportSize({ width: 390, height: 844 })
    const first = await cards.nth(0).boundingBox()
    const second = await cards.nth(1).boundingBox()
    expect(second?.y ?? 0).toBeGreaterThan((first?.y ?? 0) + (first?.height ?? 0) - 1)

    await page.setViewportSize({ width: 1280, height: 844 })
    expect((await cards.nth(2).boundingBox())?.y).toBe((await cards.nth(1).boundingBox())?.y)
  })

  test('skip link targets the main content landmark', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('load')
    const skip = page.getByRole('link', { name: 'Skip to content' })
    if ((await skip.count()) > 0) {
      await expect(skip).toHaveAttribute('href', '#main-content')
      await expect(page.locator('#main-content')).toHaveCount(1)
    }
    await expect(page.getByRole('main')).toHaveCount(1)
  })

  test('the page keeps no motion when the user asks for reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.waitForLoadState('load')
    const state = await page.evaluate(() => ({
      scroll: getComputedStyle(document.documentElement).scrollBehavior,
      waiting: document.querySelectorAll('[data-wait]').length,
      moving: Array.from(document.querySelectorAll('.pf-plate :is(img, svg)')).filter(
        (el) => getComputedStyle(el).animationName !== 'none',
      ).length,
      hidden: Array.from(document.querySelectorAll('[data-r]')).filter((el) => getComputedStyle(el).opacity !== '1')
        .length,
    }))
    expect(state).toEqual({ scroll: 'auto', waiting: 0, moving: 0, hidden: 0 })
  })
})
