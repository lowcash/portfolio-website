import { expect, test } from '@playwright/test'

// Real mouse-wheel scrolling from the top to the bottom must mark every bar section in turn, About included.
// 500px per wheel event is a fast flick; a notch is about 100px
const VIEWPORTS = [
  { width: 1280, height: 800, step: 500 },
  { width: 390, height: 844, step: 500 },
] as const

test.describe('Home nav follows real wheel scrolling', () => {
  for (const viewport of VIEWPORTS) {
    test(`every section is marked while wheeling down at ${viewport.width}x${viewport.height} in flicks`, async ({
      page,
      isMobile,
    }) => {
      test.skip(isMobile, 'mouse wheel input is desktop only; the 390 case runs on desktop-chrome')
      await page.setViewportSize(viewport)
      await page.goto('/')
      await page.waitForLoadState('load')
      await page.mouse.move(viewport.width / 2, viewport.height / 2)

      const seen: string[] = []
      for (let step = 0; step < 200; step++) {
        const now = await page
          .locator('.pf-bar a[aria-current]')
          .evaluateAll((els) => els.map((el) => el.getAttribute('href')).join(','))
        if (now && seen.at(-1) !== now) seen.push(now)
        const bottom = await page.evaluate(
          () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2,
        )
        if (bottom) break
        await page.mouse.wheel(0, viewport.step)
        await page.waitForTimeout(60)
      }

      expect(seen).toEqual(['#apps', '#work', '#about', '#contact'])
    })
  }
})
