import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { WorksGallery } from '@/components/WorksGallery'
import { toWorks } from '@/components/works'
import { isLocale, localizedPath } from '@/i18n/config'
import { getEserler, getSiteAyarlari, getTeknikler, getUi } from '@/lib/data'
import { JsonLd, eserListesi } from '@/lib/jsonld'
import { sayfaMeta } from '@/lib/seo'

import '../../styles/eserler.css'

const SAYFA_BASLIGI = {
  tr: 'Tezhip ve Minyatür Eserleri',
  en: 'Illumination & Miniature Works',
  ar: 'أعمال التذهيب والمنمنمات',
} as const

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [ui, eserler] = await Promise.all([getUi(locale), getEserler(locale)])
  const ilk = toWorks(eserler)[0]
  return sayfaMeta({
    locale,
    yol: (l) => localizedPath('eserler', l),
    baslik: SAYFA_BASLIGI[locale] || ui.navEserler,
    aciklama: ui.eserlerAciklama,
    gorsel: ilk
      ? { url: ilk.kanonikSrc, width: ilk.width ?? undefined, height: ilk.height ?? undefined, alt: ilk.baslik }
      : null,
  })
}

export default async function EserlerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const [ui, ayarlar, eserler, teknikler] = await Promise.all([
    getUi(locale),
    getSiteAyarlari(locale),
    getEserler(locale),
    getTeknikler(locale),
  ])

  const works = toWorks(eserler)

  return (
    <div className="eserler-sayfa">
      <Header locale={locale} ui={ui} activeKey="eserler" />
      <div className="page-head wrap">
        <h1>{ui.eserlerBaslik}</h1>
        <div className="gold-bar" />
        <p>{ui.eserlerAciklama}</p>
      </div>
      <JsonLd data={eserListesi(works, locale)} />
      <WorksGallery
        works={works}
        teknikler={teknikler.map((t) => t.ad)}
        ui={ui}
        locale={locale}
      />
      <Footer locale={locale} ui={ui} ayarlar={ayarlar} />
    </div>
  )
}
