import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { toDersler } from '@/components/dersler'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { portreUrl } from '@/components/hayati'
import { HomeDersler } from '@/components/HomeDersler'
import { HomeHayati } from '@/components/HomeHayati'
import { HomeWorks } from '@/components/HomeWorks'
import { LOGO_SRC } from '@/components/logo'
import { toWorks } from '@/components/works'
import { isLocale, localizedPath } from '@/i18n/config'
import {
  getAnasayfa,
  getAnasayfaEserleri,
  getDersler,
  getHayati,
  getSiteAyarlari,
  getUi,
} from '@/lib/data'
import { JsonLd, eserListesi, kisi, webSayfasi } from '@/lib/jsonld'
import { sayfaMeta } from '@/lib/seo'

import '../styles/anasayfa.css'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const anasayfa = await getAnasayfa(locale)
  return sayfaMeta({
    locale,
    yol: (l) => localizedPath('home', l),
    aciklama: anasayfa.metaAciklama,
  })
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const [ui, ayarlar, anasayfa, secmeDocs, derslerDocs, hayati] = await Promise.all([
    getUi(locale),
    getSiteAyarlari(locale),
    getAnasayfa(locale),
    getAnasayfaEserleri(locale),
    getDersler(locale),
    getHayati(locale),
  ])

  const secmeEserler = toWorks(secmeDocs)

  return (
    <div className="home">
      <Header locale={locale} ui={ui} activeKey="home" />
      <JsonLd
        data={kisi({
          locale,
          ayarlar,
          unvanlar: anasayfa.heroEyebrow,
          aciklama: anasayfa.metaAciklama ?? hayati.girisCumlesi,
          portre: portreUrl(hayati),
        })}
      />
      <JsonLd
        data={webSayfasi({
          locale,
          aciklama: anasayfa.metaAciklama ?? hayati.girisCumlesi,
        })}
      />
      {secmeEserler.length > 0 && <JsonLd data={eserListesi(secmeEserler, locale)} />}

      {/* Hero Bölümü */}
      <section id="anasayfa" className="hero-sec">
        <div className="hero-veil" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-emblem">
            <div className="hero-emblem-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={LOGO_SRC}
                alt={anasayfa.heroBaslik ?? 'Süreyya Alper'}
                width={245}
                height={245}
                fetchPriority="high"
              />
            </div>
          </div>
          <h1>
            <span className="gold-text">{anasayfa.heroBaslik}</span>
          </h1>
          {anasayfa.heroEyebrow && <p className="hero-roles">{anasayfa.heroEyebrow}</p>}
          {anasayfa.heroAciklama && <p className="hero-lead">{anasayfa.heroAciklama}</p>}
          <div className="hero-actions">
            <Link className="btn-primary" href={localizedPath('eserler', locale)}>
              {anasayfa.heroBirincilButon}
            </Link>
            <Link className="btn-outline" href={localizedPath('iletisim', locale)}>
              {anasayfa.heroIkincilButon}
            </Link>
          </div>
        </div>
      </section>

      {/* Hakkında Özeti (İletişim bloğu ana sayfadan kaldırıldı; Hayatı sayfasına bağlanır) */}
      <HomeHayati hayati={hayati} ui={ui} locale={locale} />

      {/* Seçme Eserler (Panelden anasayfadaGoster ile belirlenenler) */}
      <section id="eserler" className="home-works-sec">
        <div className="wrap">
          <div className="sec-center-head">
            {anasayfa.eserlerEyebrow && <div className="eyebrow">{anasayfa.eserlerEyebrow}</div>}
            <h2 className="gold-text">{anasayfa.eserlerBaslik}</h2>
            <div className="gold-bar" />
            {anasayfa.eserlerAciklama && <p className="sec-sub">{anasayfa.eserlerAciklama}</p>}
          </div>

          <HomeWorks works={secmeEserler} ui={ui} locale={locale} />

          <div className="home-works-more">
            <Link className="btn-outline" href={localizedPath('eserler', locale)}>
              {ui.tumEserlerOk}
            </Link>
          </div>
        </div>
      </section>

      {/* Güncel Dersler (Panelden açılıp kapatılabilir) */}
      {anasayfa.dersleriGoster !== false && (
        <HomeDersler dersler={toDersler(derslerDocs)} ui={ui} locale={locale} />
      )}

      <Footer locale={locale} ui={ui} ayarlar={ayarlar} />
    </div>
  )
}
