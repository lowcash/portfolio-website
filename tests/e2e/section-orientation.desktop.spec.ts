import { expect, test } from '@playwright/test'

// Section order on the home page: apps, work, about, contact, each one after the other from top to bottom.
test.describe('Section order (desktop)', () => {
  test('apps, work, about and contact follow each other in that order', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
    const tops = await page.evaluate(() =>
      ['apps', 'work', 'about', 'contact'].map((id) => {
        const el = document.getElementById(id) ?? document.querySelector('.pf-about')
        return el ? el.getBoundingClientRect().top + window.scrollY : -1
      }),
    )
    for (let i = 1; i < tops.length; i += 1) {
      expect(tops[i]).toBeGreaterThan(tops[i - 1])
    }
  })
})
