import { expect, test } from '@playwright/test'

// Vertical rhythm: every section has the same top padding on the desktop layout.
test.describe('Layout rhythm (desktop)', () => {
  test('the page sections share one padding-top', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
    const paddings = await page.evaluate(() =>
      Array.from(document.querySelectorAll('main > section')).map((el) => getComputedStyle(el).paddingTop),
    )
    expect(paddings.length).toBeGreaterThan(0)
    expect(new Set(paddings).size).toBe(1)
  })
})
