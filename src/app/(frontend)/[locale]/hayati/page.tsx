import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Fragment } from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { portreUrl, sayfaHref, toHocalar, type Hoca } from '@/components/hayati'
import { isLocale, localizedPath } from '@/i18n/config'
import { getAnasayfa, getHayati, getHocalar, getSiteAyarlari, getUi } from '@/lib/data'
import { duyarli } from '@/lib/img'
import { JsonLd, kisi } from '@/lib/jsonld'
import { RichText, sectionIds, type Blocks } from '@/lib/richtext'
import { sayfaMeta } from '@/lib/seo'

import '../../styles/hayati.css'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [ui, hayati] = await Promise.all([getUi(locale), getHayati(locale)])
  const portre = portreUrl(hayati)
  return sayfaMeta({
    locale,
    yol: (l) => localizedPath('hayati', l),
    baslik: ui.navHayati,
    aciklama: hayati.girisCumlesi,
    gorsel: portre ? { url: portre, alt: ui.hayatiPortreAlt ?? undefined } : null,
  })
}

function hocaKartlari(hocalar: Hoca[]): Blocks {
  return {
    hocaKartlari: () =>
      hocalar.length > 0 ? (
        <div className="hayati-masters-grid">
          {hocalar.map((h) => (
            <div className="hayati-master-card" key={h.id}>
              <div className="alan">{h.alan}</div>
              <h3>{h.ad}</h3>
              {h.sayfaAciklama && <p>{h.sayfaAciklama}</p>}
            </div>
          ))}
        </div>
      ) : null,
  }
}

export default async function HayatiPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const [ui, ayarlar, anasayfa, hayati, hocalarDocs] = await Promise.all([
    getUi(locale),
    getSiteAyarlari(locale),
    getAnasayfa(locale),
    getHayati(locale),
    getHocalar(locale),
  ])
  const portre = portreUrl(hayati)
  const bolumler = hayati.bolumler ?? []
  const ids = sectionIds(bolumler.map((b) => b.baslik))
  const kunye = hayati.kunye ?? []
  const bloklar = hocaKartlari(toHocalar(hocalarDocs))

  return (
    <>
      <Header locale={locale} ui={ui} activeKey="hayati" />
      <JsonLd data={kisi({ locale, ayarlar, unvanlar: anasayfa.heroEyebrow, aciklama: hayati.girisCumlesi, portre })} />

      <div className="page-head wrap">
        <h1>{ui.navHayati}</h1>
        <div className="gold-bar" />
      </div>

      <main className="wrap hayati-page">
        {/* Sanatçı Profil & Künye Kartı */}
        <section className="hayati-hero-card">
          {portre && (
            <div className="hayati-portrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                {...duyarli(portre, '(max-width: 960px) 100vw, 320px')}
                alt={ui.hayatiPortreAlt ?? 'Süreyya Alper — Müzehhibe'}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          )}

          <div className="hayati-hero-content">
            {anasayfa.heroEyebrow && <span className="roles-badge">{anasayfa.heroEyebrow}</span>}
            <h2 className="gold-text">{anasayfa.heroBaslik}</h2>
            {hayati.girisCumlesi && <p className="lead">{hayati.girisCumlesi}</p>}

            {kunye.length > 0 && (
              <div className="hayati-facts-grid">
                {kunye.map((k, n) => (
                  <div className="hayati-fact-box" key={k.id ?? n}>
                    <span className="lbl">{k.etiket}</span>
                    <div className="val">
                      {k.deger.split('\n').map((satir, i) => (
                        <Fragment key={i}>
                          {i > 0 && <br />}
                          {satir}
                        </Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Sanat Yolculuğu Bölümleri */}
        {bolumler.length > 0 && (
          <div className="hayati-sections">
            {bolumler.map((b, n) => (
              <section className="hayati-sec-card" id={ids[n]} key={b.id ?? n}>
                <div className="hayati-sec-head">
                  <span className="hayati-sec-num">{String(n + 1).padStart(2, '0')}</span>
                  <h2>{b.baslik}</h2>
                </div>
                <div className="hayati-sec-body">
                  <RichText data={b.govde} locale={locale} blocks={bloklar} />
                </div>
                {(b.baglantilar ?? []).length > 0 && (
                  <div className="hayati-sec-links">
                    {(b.baglantilar ?? []).map((l, i) => (
                      <Link className="btn-outline" key={l.id ?? i} href={sayfaHref(l.sayfa, locale)}>
                        {l.etiket}
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        )}

        {/* Alt Sanat Sözü & Bağlantılar */}
        {hayati.kapanis && (
          <section className="hayati-quote-banner">
            <blockquote>&ldquo;{hayati.kapanis}&rdquo;</blockquote>
            <div className="hayati-quote-actions">
              <Link className="btn-primary" href={localizedPath('eserler', locale)}>
                {anasayfa.heroBirincilButon}
              </Link>
              <Link className="btn-outline" href={localizedPath('iletisim', locale)}>
                {anasayfa.heroIkincilButon}
              </Link>
            </div>
          </section>
        )}
      </main>

      <Footer locale={locale} ui={ui} ayarlar={ayarlar} />
    </>
  )
}
