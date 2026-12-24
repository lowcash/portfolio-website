import { expect, test } from '@playwright/test'

// Vertical rhythm: every group and section after the first starts the same distance below the previous one.
test.describe('Layout rhythm (desktop)', () => {
  test('groups and sections share one top margin', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
    const margins = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.pf-group + .pf-group, .pf-block')).map(
        (el) => getComputedStyle(el).marginTop,
      ),
    )
    expect(margins.length).toBeGreaterThan(0)
    expect(new Set(margins).size).toBe(1)
  })
})
