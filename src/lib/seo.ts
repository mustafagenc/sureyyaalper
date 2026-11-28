import type { Metadata } from 'next'

import { DEFAULT_LOCALE, LOCALES, type Locale } from '@/i18n/config'
import { siteUrl } from '@/lib/site'

export const SITE_NAME = 'Süreyya Alper'

export const OG_DEFAULT: { url: string; width?: number; height?: number; alt?: string } = {
  url: '/og.jpg',
  width: 1200,
  height: 630,
  alt: 'Süreyya Alper — Müzehhibe',
}

export const THUMBNAIL_DEFAULT: { url: string; width: number; height: number } = {
  url: '/thumbnail.jpg',
  width: 1200,
  height: 1200,
}

const OG_LOCALE: Record<Locale, string> = { tr: 'tr_TR', en: 'en_US', ar: 'ar_AR' }

export const mutlak = (url: string): string => (/^https?:\/\//.test(url) ? url : siteUrl() + url)

type Secenek = {
  locale: Locale
  yol: (l: Locale) => string
  baslik?: string | null
  aciklama?: string | null
  gorsel?: { url: string; width?: number; height?: number; alt?: string } | null
}

export function sayfaMeta({ locale, yol, baslik, aciklama, gorsel }: Secenek): Metadata {
  const base = siteUrl()
  const url = base + yol(locale)
  const languages: Record<string, string> = Object.fromEntries(LOCALES.map((l) => [l, base + yol(l)]))
  languages['x-default'] = base + yol(DEFAULT_LOCALE)
  const tamBaslik = baslik ? `${baslik} · ${SITE_NAME}` : SITE_NAME
  const g = gorsel ?? OG_DEFAULT
  const onizlemeUrl = mutlak((gorsel ?? THUMBNAIL_DEFAULT).url)
  const birincilGorsel = { ...g, url: mutlak(g.url), alt: g.alt ?? tamBaslik }
  const ogGorseller = gorsel
    ? [birincilGorsel]
    : [birincilGorsel, { ...THUMBNAIL_DEFAULT, url: onizlemeUrl, alt: tamBaslik }]
  return {
    ...(baslik ? { title: baslik } : {}),
    ...(aciklama ? { description: aciklama } : {}),
    alternates: { canonical: url, languages },
    robots: { 'max-image-preview': 'large' },
    other: { thumbnail: onizlemeUrl },
    openGraph: {
      title: tamBaslik,
      description: aciklama || undefined,
      url,
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      images: ogGorseller,
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title: tamBaslik, description: aciklama || undefined, images: [birincilGorsel] },
  }
}
