import { expect, test } from '@playwright/test'

test.describe('Content sections baseline', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
  })

  test('the work section lists the three client sites, linked to the live addresses', async ({ page }) => {
    await expect(page.locator('#work .pf-client')).toHaveCount(3)
    await expect(page.locator('#work a[href="https://pinkladyphuket.com/"]')).toHaveCount(1)
    await expect(page.locator('#work a[href="https://pohlazenipoteleadusi.cz/"]')).toHaveCount(1)
    await expect(page.locator('#work a[href="https://akce.zivesklo.cz/"]')).toHaveCount(1)
  })

  test('every preview picture has alt text and loads', async ({ page }) => {
    const images = page.locator('main img')
    await expect(images).toHaveCount(14)
    for (const img of await images.all()) {
      await expect(img).toHaveAttribute('alt', /.+/)
      await img.scrollIntoViewIfNeeded()
      await expect.poll(() => img.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
    }
  })

  test('the world simulation is described as such, not as a game', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'World simulation' })).toBeVisible()
    await expect(page.getByText(/photorealistic\sworld\senvironment\sand\ssimulation/)).toBeVisible()
    await expect(page.locator('#apps')).not.toContainText(/\bgame\b/i)
  })

  test('the about section keeps the background, the thesis and the agent-work paragraph', async ({ page }) => {
    const about = page.locator('#about')
    await expect(about.getByRole('heading', { name: 'About' })).toBeVisible()
    await expect(about.getByText(/Four\syears\son\s2D\sweb\sgames/)).toBeVisible()
    await expect(about.getByText(/I\sbuild\swith\sAI\sagents/)).toBeVisible()
    await expect(about.getByRole('link', { name: 'demo video' })).toHaveAttribute(
      'href',
      'https://youtu.be/8PpEFLIw7TY',
    )
  })
})
