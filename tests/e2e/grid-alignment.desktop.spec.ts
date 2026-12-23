import { expect, test } from '@playwright/test'

// Alignment on the desktop layout: the apps grid and the work cards start at the same left edge as the section headings.
test.describe('Grid alignment (desktop)', () => {
  test('section headings and the apps list share one left edge', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
    const lefts = await page.evaluate(() => {
      const left = (sel: string) =>
        Math.round((document.querySelector(sel) as HTMLElement).getBoundingClientRect().left)
      return [left('#apps h2'), left('#apps .pf-apps'), left('#work h2'), left('#work .pf-projects')]
    })
    expect(new Set(lefts.slice(0, 2)).size).toBe(1)
    expect(new Set(lefts.slice(2)).size).toBe(1)
  })
})
