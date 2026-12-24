import { expect, test } from '@playwright/test'

/**
 * Local-only visual regression net for the one-page home (mockup 2026-12-24). Snapshots are platform specific, so CI skips it.
 * Update intentionally with: pnpm exec playwright test visual-baseline --update-snapshots
 */
const SECTION_IDS = ['top', 'apps', 'work', 'contact'] as const

const FREEZE_CSS = `
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
    caret-color: transparent !important;
  }
`

test.describe('Visual baseline', () => {
  test.skip(Boolean(process.env.CI), 'Snapshots are generated on macOS only')

  for (const sectionId of SECTION_IDS) {
    test(`section ${sectionId}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: 'dark' })
      await page.goto('/')
      await page.waitForLoadState('load')
      await page.evaluate(async () => {
        const images = Array.from(document.images)
        images.forEach((img) => (img.loading = 'eager'))
        await Promise.all(images.map((img) => img.decode()))
      })
      await page.addStyleTag({ content: FREEZE_CSS })

      await page.evaluate((id) => {
        const target = document.getElementById(id)
        if (target) {
          window.scrollTo({ top: target.offsetTop, behavior: 'instant' })
        }
      }, sectionId)
      await page.waitForTimeout(300)

      await expect(page).toHaveScreenshot(`${sectionId}.png`, {
        maxDiffPixelRatio: 0.01,
        animations: 'disabled',
      })
    })
  }
})
