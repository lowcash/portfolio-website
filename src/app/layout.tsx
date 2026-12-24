import localFont from 'next/font/local'

import { PERSON_JSON_LD, ROOT_METADATA, ROOT_VIEWPORT } from '@/app/site-metadata'
import { Analytics } from '@vercel/analytics/next'

import { THEME_INIT_SCRIPT } from '@/lib/theme'

import { SkipToContentLink } from '@/components/ui/skip-to-content-link'

import '../styles/globals.css'

// Libre Franklin, variable weight, as two subsets: Latin and Latin Extended (the "š" of the name lives in the second).
const franklin = localFont({
  src: './fonts/libre-franklin-latin.woff2',
  weight: '100 900',
  variable: '--font-franklin',
  display: 'swap',
  adjustFontFallback: false,
})

const franklinExt = localFont({
  src: './fonts/libre-franklin-latin-ext.woff2',
  weight: '100 900',
  variable: '--font-franklin-ext',
  display: 'swap',
  adjustFontFallback: false,
})

export const viewport = ROOT_VIEWPORT

export const metadata = ROOT_METADATA

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const enableVercelAnalytics = Boolean(process.env.VERCEL || process.env.VERCEL_ENV || process.env.VERCEL_URL)

  return (
    // data-theme is set by the script below before React hydrates
    <html lang='en' className={`${franklin.variable} ${franklinExt.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className='pf'>
        {/* Controls that need JavaScript are visible by default and hidden only when scripting is off */}
        <noscript>
          <style>{'.js-only{display:none}.no-js-only{display:revert}'}</style>
        </noscript>
        <SkipToContentLink />

        {children}

        <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }} />
        {enableVercelAnalytics ? <Analytics /> : null}
      </body>
    </html>
  )
}
