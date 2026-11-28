import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

import { WebMcp } from '@/components/WebMcp'
import { DEFAULT_LOCALE, dir, isLocale, LOCALES } from '@/i18n/config'
import { siteUrl } from '@/lib/site'

import { fontVars } from '../fonts'
import '../styles/ortak.css'

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: 'Süreyya Alper — Geleneksel Türk Sanatları Ustası | Müzehhibe',
    template: '%s · Süreyya Alper',
  },
  description:
    "Geleneksel müzehhiplik sanatını modern yorumlarla harmanlayan usta sanatçı Süreyya Alper'in tezhip ve minyatür eserlerini, biyografisini ve çalışmalarını keşfedin.",
  authors: [{ name: 'Süreyya Alper' }],
  creator: 'Süreyya Alper',
  publisher: 'Süreyya Alper',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  },
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'Süreyya Alper', statusBarStyle: 'black-translucent' },
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const safeLocale = isLocale(locale) ? locale : DEFAULT_LOCALE

  return (
    <html lang={safeLocale} dir={dir(safeLocale)} className={fontVars}>
      <body>
        {children}
        <WebMcp />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
