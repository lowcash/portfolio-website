import { expect, test } from '@playwright/test'

// Alignment on the desktop layout: the hero, every heading and every grid start at the same left edge.
test.describe('Grid alignment (desktop)', () => {
  test('headings and grids share one left edge', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
    const lefts = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.pf-bar, .pf-grid, .pf h2')).map((el) =>
        Math.round(el.getBoundingClientRect().left),
      ),
    )
    expect(new Set(lefts).size).toBe(1)
  })
})
