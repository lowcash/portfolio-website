import { expect, test } from '@playwright/test'

// The orb animation was removed with the 2026-12-23 home page. Guard: the page does not animate in a loop.
test.describe('Page stability (desktop)', () => {
  test('the page renders with no running animation on the hero', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
    const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length)
    expect(running).toBe(0)
  })
})
