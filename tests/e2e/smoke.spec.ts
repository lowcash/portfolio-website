import { expect, test } from '@playwright/test'

// The one-page home (mockup 2026-12-23): app bar, hero, apps, work, about, contact.
const SECTION_IDS = ['apps', 'work', 'contact'] as const

test.describe('Portfolio smoke baseline', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await page.waitForLoadState('load')
  })

  test('each primary section is rendered exactly once', async ({ page }) => {
    for (const id of SECTION_IDS) {
      await expect(page.locator(`#${id}`)).toHaveCount(1)
    }
    await expect(page.locator('header.app-bar')).toHaveCount(1)
  })

  test('hero shows the name, the one-line summary and both actions', async ({ page }) => {
    const hero = page.locator('.pf-hero')
    await expect(hero.getByRole('heading', { level: 1, name: 'Lukáš Machala' })).toBeVisible()
    await expect(hero.getByText(/Software engineer: I take web apps, data pipelines/)).toBeVisible()
    await expect(hero.getByRole('link', { name: 'apps' })).toHaveAttribute('href', '#apps')
    await expect(hero.getByRole('link', { name: 'contact' })).toHaveAttribute('href', '#contact')
  })

  test('the apps list has eleven entries, each with an open link to its VPS address', async ({ page }) => {
    await expect(page.locator('.pf-app')).toHaveCount(11)
    const links = page.locator('.pf-app__open')
    await expect(links).toHaveCount(11)
    for (const href of await links.evaluateAll((els) => els.map((el) => el.getAttribute('href')))) {
      expect(href).toMatch(/^https:\/\/[a-z-]+\.132-226-195-7\.sslip\.io\/$/)
    }
  })

  test('contact exposes the mail, GitHub and LinkedIn links', async ({ page }) => {
    const contact = page.locator('#contact')
    await expect(contact.getByRole('link', { name: 'lukas.lowcash@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:lukas.lowcash@gmail.com',
    )
    await expect(contact.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/lowcash')
    await expect(contact.getByRole('link', { name: 'LinkedIn' })).toBeVisible()
  })
})
