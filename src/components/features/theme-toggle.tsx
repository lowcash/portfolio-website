'use client'

import { THEME_STORAGE_KEY } from '@/lib/theme'

/**
 * Switches between light and dark. Until it is used, the theme follows the system (CSS only). A click sets data-theme on
 * <html> and remembers it. Both labels are in the markup and CSS shows the one that matches, so the static page is right.
 */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement
    const isDark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches
    const next = isDark ? 'light' : 'dark'

    root.dataset.theme = next
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // storage is blocked: the choice lasts until the page is left
    }
  }

  return (
    <button type='button' className='pf-theme js-only' onClick={toggle}>
      <span className='pf-theme__light'>Light theme</span>
      <span className='pf-theme__dark'>Dark theme</span>
    </button>
  )
}
