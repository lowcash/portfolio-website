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

  test('the hero states the role without a first-person claim', async ({ page }) => {
    await expect(page.locator('.pf-hero p')).toHaveText(
      /Software\sengineer:\sweb\sapps,\sdata\spipelines,\stools\sfor\saudio\sand\svideo$/,
    )
  })

  test('Land of Machala is a plain card with no section heading and no simulation claim', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'World simulation' })).toHaveCount(0)
    await expect(page.locator('#apps').getByRole('link', { name: 'Land of Machala' })).toBeVisible()
    await expect(page.getByText(/A\sphotorealistic\svillage\sto\swalk\saround\sin\sthe\sbrowser/)).toBeVisible()
    await expect(page.locator('#apps')).not.toContainText(/\bgame\b|simulation|\bworld\b/i)
  })

  test('the about section separates work, education, thesis project and music', async ({ page }) => {
    const about = page.locator('#about')
    await expect(about.getByRole('heading', { level: 2, name: 'About' })).toBeVisible()
    await expect(about.getByRole('heading', { level: 3 })).toHaveText(['Work', 'Education', 'Thesis project', 'Music'])

    const paragraphs = about.locator('p')
    await expect(paragraphs).toHaveText([
      /Four\syears\son\s2D\sweb\sgames.*CRM\splatforms$/,
      /Computer\sgraphics\sat\sVŠB.*\(Bc\.\s2017,\sIng\.\s2020\)$/,
      /collaborative\sAR\ssystem\sin\sC\+\+\sand\sOpenCV,\sdemo\svideo$/,
      /Off\sduty:\sdrum\s&\sbass\sas\slowcash$/,
    ])
    await expect(about.getByRole('link', { name: 'demo video' })).toHaveAttribute(
      'href',
      'https://youtu.be/8PpEFLIw7TY',
    )
    await expect(about.getByRole('link', { name: 'lowcash' })).toHaveAttribute(
      'href',
      'https://www.youtube.com/@LTDLowcash',
    )
    await expect(about).not.toContainText(/quantitative|AI agents|hypothesis|backtest/i)

    // two even columns, one type size and colour
    const boxes = await about.locator('.pf-facts > div').evaluateAll((els) =>
      els.map((el) => {
        const cs = getComputedStyle(el.querySelector('p')!)
        const r = el.getBoundingClientRect()
        return { top: Math.round(r.top), left: Math.round(r.left), size: cs.fontSize, color: cs.color }
      }),
    )
    for (const key of ['size', 'color'] as const) {
      expect(new Set(boxes.map((b) => b[key])).size).toBe(1)
    }
    for (const key of ['top', 'left'] as const) {
      expect(new Set(boxes.map((b) => b[key])).size).toBe(2)
    }
  })
})
