import { localizedPath, type Locale } from '@/i18n/config'
import { mediaUrl } from '@/lib/media'
import type { Hayati, Hocalar } from '@/payload-types'

export type Hoca = {
  id: number | string
  ad: string
  alan: string
  aciklama: string
  sayfaAciklama: string | null
}

export function toHocalar(docs: Hocalar[]): Hoca[] {
  return docs.map((d) => ({
    id: d.id,
    ad: d.ad,
    alan: d.alan,
    aciklama: d.aciklama,
    sayfaAciklama: d.sayfaAciklama || d.aciklama || null,
  }))
}

export function portreUrl(h: Pick<Hayati, 'portre'>): string | null {
  return h.portre && typeof h.portre === 'object' ? mediaUrl(h.portre) : null
}

export function sayfaHref(sayfa: 'eserler' | 'iletisim', locale: Locale): string {
  return localizedPath(sayfa, locale)
}
