import type { MetadataRoute } from 'next'

import { portreUrl } from '@/components/hayati'
import { LOCALES, ROUTES, eserPath, localizedPath, type Locale, type PageKey } from '@/i18n/config'
import { getEserler, getHayati } from '@/lib/data'
import { kanonikGorselYolu, kanonikMediaUrl } from '@/lib/media'
import { mutlak } from '@/lib/seo'
import { siteUrl } from '@/lib/site'
import type { Media } from '@/payload-types'

const gorselAdresi = (m: unknown): string | null => {
  const u = kanonikMediaUrl(m && typeof m === 'object' ? (m as Media) : null)
  return u ? new URL(mutlak(u)).href : null
}

const tekilGorseller = (liste: (string | null)[]): string[] => [
  ...new Set(liste.filter((x): x is string => Boolean(x))),
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl()
  const [eserlerDocs, hayati] = await Promise.all([getEserler('tr'), getHayati('tr')])

  const secmeEserler = eserlerDocs
    .filter((e) => e.anasayfadaGoster)
    .sort((a, b) => (a.anasayfaSira ?? 0) - (b.anasayfaSira ?? 0))
  const portre = portreUrl(hayati) ? new URL(mutlak(kanonikGorselYolu(portreUrl(hayati)!))).href : null
  const sayfaGorselleri: Partial<Record<PageKey, string[]>> = {
    home: tekilGorseller([portre, ...secmeEserler.map((e) => gorselAdresi(e.gorsel))]),
    eserler: tekilGorseller(eserlerDocs.map((e) => gorselAdresi(e.gorsel))),
    hayati: tekilGorseller([portre]),
  }

  const entry = (
    pathFor: (l: Locale) => string,
    images?: string[],
    lastModified?: string,
  ): MetadataRoute.Sitemap =>
    LOCALES.map((l) => ({
      url: base + pathFor(l),
      alternates: { languages: Object.fromEntries(LOCALES.map((x) => [x, base + pathFor(x)])) },
      ...(lastModified ? { lastModified } : {}),
      ...(images && images.length > 0 ? { images } : {}),
    }))

  const pages = (Object.keys(ROUTES) as PageKey[]).flatMap((key) =>
    entry((l) => localizedPath(key, l), sayfaGorselleri[key]),
  )

  const eserler = eserlerDocs
    .filter((e): e is typeof e & { slug: string } => typeof e.slug === 'string' && e.slug.length > 0)
    .flatMap((e) => entry((l) => eserPath(e.slug, l), tekilGorseller([gorselAdresi(e.gorsel)]), e.updatedAt))

  return [...pages, ...eserler]
}
