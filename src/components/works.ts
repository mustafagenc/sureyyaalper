import type { Locale } from '@/i18n/config'
import { kanonikGorselYolu, mediaUrl } from '@/lib/media'
import type { EserTurleri, Eserler, Media, Teknikler } from '@/payload-types'

export type Work = {
  id: number
  slug: string
  baslik: string
  src: string
  kanonikSrc: string
  width: number | null
  height: number | null
  oran: number
  teknikler: string[]
  tur: string | null
  yil: string | null
  aciklama: string | null
  olcu: string | null
  malzeme: string | null
  hattat: string | null
  koleksiyon: string | null
}

export const SANATCI_ETIKETI: Record<Locale, string> = {
  tr: 'Müzehhibe Süreyya Alper',
  en: 'Master Illuminator Süreyya Alper',
  ar: 'المُذهِّبة ثريا ألبير',
}

const text = (s: string | null | undefined) => (s && s.trim() ? s.trim() : null)

export function workAlt(
  w: Pick<Work, 'baslik' | 'teknikler' | 'tur' | 'yil'>,
  locale: Locale = 'tr',
): string {
  const detay = [...w.teknikler, w.tur, w.yil]
    .map((s) => (s ?? '').trim())
    .filter(Boolean)
    .join(' · ')
  return `${w.baslik} — ${SANATCI_ETIKETI[locale]}${detay ? ` (${detay})` : ''}`
}

export function workAciklama(
  w: Pick<Work, 'baslik' | 'teknikler' | 'tur' | 'yil' | 'aciklama'>,
  locale: Locale,
): string {
  const kunye = [...w.teknikler, w.tur, w.yil].filter(Boolean).join(' · ')
  const bas = `${SANATCI_ETIKETI[locale]}: ${w.baslik}${kunye ? ` (${kunye})` : ''}.`
  return w.aciklama ? `${bas} ${w.aciklama}` : bas
}

export function toWorks(docs: Eserler[]): Work[] {
  const out: Work[] = []
  for (const d of docs) {
    const g = typeof d.gorsel === 'object' ? (d.gorsel as Media | null) : null
    const src = mediaUrl(g)
    if (!g || !src) continue
    const width = g.width ?? null
    const height = g.height ?? null
    const oran = width && height ? width / height : d.oran || 1
    out.push({
      id: d.id,
      slug: typeof d.slug === 'string' && d.slug ? d.slug : String(d.id),
      baslik: d.baslik,
      src,
      kanonikSrc: kanonikGorselYolu(src),
      width,
      height,
      oran,
      teknikler: (d.teknikler ?? [])
        .map((t) => (typeof t === 'object' ? (t as Teknikler).ad : ''))
        .filter(Boolean),
      tur: typeof d.tur === 'object' && d.tur ? text((d.tur as EserTurleri).ad) : null,
      yil: text(d.yil),
      aciklama: text(d.aciklama),
      olcu: text(d.olcu),
      malzeme: text(d.malzeme),
      hattat: text(d.hattat),
      koleksiyon: text(d.koleksiyon),
    })
  }
  return out
}
