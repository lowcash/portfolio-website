import { expect, test } from '@playwright/test'

test.describe('Content sections baseline', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
  })

  test('the work section lists the three projects, with the client shots first', async ({ page }) => {
    await expect(page.locator('#work .pf-project')).toHaveCount(3)
    await expect(page.locator('#work .pf-project__shots a')).toHaveCount(3)
    await expect(page.locator('#work .pf-project h3').nth(0)).toHaveText('Client websites')
  })

  test('client shots link to the live sites and the demo video is linked', async ({ page }) => {
    await expect(page.locator('#work a[href="https://pinkladyphuket.com/"]')).toHaveCount(1)
    await expect(page.locator('#work a[href="https://pohlazenipoteleadusi.cz/"]')).toHaveCount(1)
    await expect(page.locator('#work a[href="https://akce.zivesklo.cz/"]')).toHaveCount(1)
    await expect(page.locator('#work a[href="https://youtu.be/8PpEFLIw7TY"]')).toHaveCount(1)
  })

  test('every client shot has alt text and a loaded image', async ({ page }) => {
    const images = page.locator('#work .pf-project__shots img')
    await expect(images).toHaveCount(3)
    for (const img of await images.all()) {
      await expect(img).toHaveAttribute('alt', /.+/)
      const loaded = await img.evaluate(
        (el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0,
      )
      expect(loaded).toBe(true)
    }
  })

  test('the about section keeps the background and the agent-work paragraph', async ({ page }) => {
    const about = page.locator('.pf-about')
    await expect(about.getByRole('heading', { name: 'about' })).toBeVisible()
    await expect(about.getByText(/Four years\s+on\s+2D\s+web\s+games/)).toBeVisible()
    await expect(about.getByText(/I build with AI agents/)).toBeVisible()
  })
})
