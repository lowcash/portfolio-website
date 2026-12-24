import { expect, test } from '@playwright/test'

// The orbs were removed with the 2026-12-23 home page. Guard: the hero text keeps a readable colour on the dark page.
test.describe('Hero text contrast (desktop)', () => {
  test('the hero heading is light on the dark page', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')
    await page.waitForLoadState('load')
    const colours = await page.evaluate(() => {
      const bg = getComputedStyle(document.body).backgroundColor
      const fg = getComputedStyle(document.querySelector('.pf-hero h1') as Element).color
      return { bg, fg }
    })
    expect(colours.bg).not.toBe(colours.fg)
    expect(colours.fg).not.toBe('rgb(0, 0, 0)')
  })
})
