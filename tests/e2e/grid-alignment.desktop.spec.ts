import { expect, test } from '@playwright/test'

// Alignment on the desktop layout: bar and headings start at the page edge, all content starts at the fifth column.
test.describe('Grid alignment (desktop)', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
  })

  for (const [name, selector] of [
    ['bar and headings', '.pf-bar a:first-child, .pf-hero, .pf h2, .pf-lead h3, .pf-mailrow'],
    ['content', '.pf-hero p, .pf-lead p, .pf-cards, .pf-facts, .pf-links'],
  ]) {
    test(`${name} share one left edge`, async ({ page }) => {
      const lefts = await page
        .locator(selector)
        .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().left)))
      expect(lefts.length).toBeGreaterThan(4)
      expect(new Set(lefts).size).toBe(1)
    })
  }
})
