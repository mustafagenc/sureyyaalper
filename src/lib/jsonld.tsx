import { eserPath, localizedPath, type Locale } from '@/i18n/config'
import { kanonikGorselYolu } from '@/lib/media'
import { mutlak, SITE_NAME, THUMBNAIL_DEFAULT } from '@/lib/seo'
import { siteUrl } from '@/lib/site'
import type { SiteAyarlari } from '@/payload-types'

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

const sosyal = (a: Pick<SiteAyarlari, 'instagram' | 'facebook' | 'youtube'>) =>
  [a.instagram, a.facebook, a.youtube].filter((x): x is string => Boolean(x))

export function kisi(opts: {
  locale: Locale
  ayarlar: Pick<SiteAyarlari, 'instagram' | 'facebook' | 'youtube'>
  unvanlar?: string | null
  aciklama?: string | null
  portre?: string | null
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl()}/#kisi`,
    name: SITE_NAME,
    alternateName: ['Müzehhibe Süreyya Alper', 'ثريا ألبير'],
    url: siteUrl() + localizedPath('home', opts.locale),
    ...(opts.unvanlar
      ? { jobTitle: opts.unvanlar.split(/[·•]/).map((s) => s.trim()).filter(Boolean) }
      : {}),
    ...(opts.aciklama ? { description: opts.aciklama } : {}),
    ...(opts.portre ? { image: mutlak(kanonikGorselYolu(opts.portre)) } : {}),
    knowsAbout: [
      'Tezhip',
      'Müzehhiplik',
      'Minyatür',
      'Altın Varak',
      'Kalem İşi',
      'Geleneksel Türk Süsleme Sanatları',
      'Turkish Illumination Art',
    ],
    sameAs: sosyal(opts.ayarlar),
  }
}

export function webSayfasi(opts: {
  locale: Locale
  aciklama?: string | null
}): Record<string, unknown> {
  const url = siteUrl() + localizedPath('home', opts.locale)
  const gorselUrl = mutlak(THUMBNAIL_DEFAULT.url)
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#sayfa`,
    url,
    name: SITE_NAME,
    inLanguage: opts.locale,
    ...(opts.aciklama ? { description: opts.aciklama } : {}),
    thumbnailUrl: gorselUrl,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: gorselUrl,
      width: THUMBNAIL_DEFAULT.width,
      height: THUMBNAIL_DEFAULT.height,
    },
    about: { '@id': `${siteUrl()}/#kisi` },
  }
}

type EserVerisi = {
  slug?: string | null
  baslik: string
  src: string
  width?: number | null
  height?: number | null
  teknikler?: string[]
  tur?: string | null
  yil?: string | null
  malzeme?: string | null
  aciklama?: string | null
}

function eserNesnesi(e: EserVerisi, locale: Locale): Record<string, unknown> {
  const base = siteUrl()
  const sanatci = { '@type': 'Person', '@id': `${base}/#kisi`, name: SITE_NAME, url: base }
  const gorselUrl = mutlak(kanonikGorselYolu(e.src))
  const sayfaUrl = e.slug ? base + eserPath(e.slug, locale) : undefined
  const bicimler = [e.tur, ...(e.teknikler ?? [])].filter((x): x is string => Boolean(x))
  return {
    '@type': 'VisualArtwork',
    ...(sayfaUrl ? { '@id': `${sayfaUrl}#eser`, url: sayfaUrl, mainEntityOfPage: sayfaUrl } : {}),
    name: e.baslik,
    creator: sanatci,
    creditText: `Müzehhibe ${SITE_NAME}`,
    copyrightNotice: `© ${SITE_NAME}`,
    inLanguage: locale,
    image: {
      '@type': 'ImageObject',
      url: gorselUrl,
      contentUrl: gorselUrl,
      creator: sanatci,
      creditText: `Müzehhibe ${SITE_NAME}`,
      copyrightNotice: `© ${SITE_NAME}`,
      acquireLicensePage: `${base}${localizedPath('iletisim', locale)}?eser=${encodeURIComponent(e.baslik)}`,
      ...(e.width ? { width: e.width } : {}),
      ...(e.height ? { height: e.height } : {}),
    },
    ...(bicimler.length > 0 ? { artform: bicimler } : {}),
    ...(e.malzeme ? { artMedium: e.malzeme } : {}),
    ...(e.yil ? { dateCreated: e.yil } : {}),
    ...(e.aciklama ? { description: e.aciklama } : {}),
  }
}

export function eserTekil(eser: EserVerisi, locale: Locale): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    ...eserNesnesi(eser, locale),
  }
}

export function eserListesi(eserler: EserVerisi[], locale: Locale): Record<string, unknown> {
  const base = siteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: eserler.map((e, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      ...(e.slug ? { url: base + eserPath(e.slug, locale) } : {}),
      item: eserNesnesi(e, locale),
    })),
  }
}
