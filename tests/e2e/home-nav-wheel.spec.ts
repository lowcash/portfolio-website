import { expect, test } from '@playwright/test'

// Wheel scrolling from the top to the bottom marks every bar section in turn, About included, for small notches
// (100px) and for big flicks (500px and 700px). Each section must own a scroll range of at least one flick.
const VIEWPORTS = [
  { width: 1280, height: 800 },
  { width: 390, height: 844 },
] as const
const STEPS = [100, 500, 700] as const

test.describe('Home nav follows real wheel scrolling', () => {
  for (const viewport of VIEWPORTS) {
    for (const step of STEPS) {
      test(`every section is marked while wheeling down at ${viewport.width}x${viewport.height} by ${step}px`, async ({
        page,
        isMobile,
      }, testInfo) => {
        test.skip(
          testInfo.project.name !== 'desktop-chrome' || isMobile,
          'mouse wheel is tested on desktop-chrome only',
        )
        await page.setViewportSize(viewport)
        await page.goto('/')
        await page.waitForLoadState('load')
        await page.mouse.move(viewport.width / 2, viewport.height / 2)

        const seen: string[] = []
        for (let index = 0; index < 200; index++) {
          const now = await page
            .locator('.pf-bar a[aria-current]')
            .evaluateAll((els) => els.map((el) => el.getAttribute('href')).join(','))
          if (now && seen.at(-1) !== now) seen.push(now)
          const bottom = await page.evaluate(
            () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2,
          )
          if (bottom) break
          await page.mouse.wheel(0, step)
          await page.waitForTimeout(60)
        }

        expect(seen).toEqual(['#apps', '#work', '#about', '#contact'])
      })
    }
  }
})
