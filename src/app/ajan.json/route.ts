import { NextResponse } from 'next/server'

import { toWorks } from '@/components/works'
import { eserPath, localizedPath } from '@/i18n/config'
import { getAnasayfa, getDersler, getEserler, getSiteAyarlari } from '@/lib/data'
import { mutlak } from '@/lib/seo'
import { siteUrl } from '@/lib/site'

export const dynamic = 'force-static'

export async function GET() {
  const base = siteUrl()
  const [anasayfa, eserlerDocs, derslerDocs, ayarlar] = await Promise.all([
    getAnasayfa('tr'),
    getEserler('tr'),
    getDersler('tr'),
    getSiteAyarlari('tr'),
  ])

  const eserler = toWorks(eserlerDocs).map((w) => ({
    baslik: w.baslik,
    slug: w.slug,
    url: base + eserPath(w.slug, 'tr'),
    gorsel: mutlak(w.kanonikSrc),
    teknikler: w.teknikler,
    tur: w.tur,
    yil: w.yil,
    olcu: w.olcu,
    malzeme: w.malzeme,
    aciklama: w.aciklama,
  }))

  const dersler = (anasayfa.dersleriGoster === false ? [] : derslerDocs).map((d) => ({
    kurum: d.kurum,
    baslik: d.baslik,
    altBaslik: d.altBaslik ?? null,
    gun: d.gun,
    saat: d.saat ?? null,
    yer: d.yer ?? null,
    kontenjan: d.kontenjan ?? null,
    bitis: d.bitis ?? null,
    basvuruUrl: `${base}${localizedPath('iletisim', 'tr')}?konu=ders`,
  }))

  const iletisim = {
    sayfaUrl: base + localizedPath('iletisim', 'tr'),
    eposta: ayarlar.eposta ?? null,
    telefon: ayarlar.telefon ?? null,
    instagram: ayarlar.instagram ?? null,
    facebook: ayarlar.facebook ?? null,
    youtube: ayarlar.youtube ?? null,
  }

  return NextResponse.json({ eserler, dersler, iletisim })
}
