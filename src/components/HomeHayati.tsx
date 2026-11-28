import Link from 'next/link'

import { localizedPath, type Locale } from '@/i18n/config'
import { duyarli } from '@/lib/img'
import { RichText } from '@/lib/richtext'
import type { Hayati, UiMetinleri } from '@/payload-types'

import { portreUrl } from './hayati'

export function HomeHayati({
  hayati,
  ui,
  locale,
}: {
  hayati: Hayati
  ui: UiMetinleri
  locale: Locale
}) {
  const portre = portreUrl(hayati)
  return (
    <section id="hakkinda" className="home-about-sec">
      <div className="wrap">
        <div className="sec-center-head">
          {ui.anasayfaHayatiEyebrow && <div className="eyebrow">{ui.anasayfaHayatiEyebrow}</div>}
          <h2 className="gold-text">{ui.anasayfaHayatiBaslik}</h2>
          <div className="gold-bar" />
        </div>

        <div className="about-grid">
          <div className="about-text">
            <RichText data={hayati.anasayfaOzet} locale={locale} />
            {hayati.anasayfaSoz && <blockquote className="quote">{hayati.anasayfaSoz}</blockquote>}
            {ui.devaminiOku && (
              <div className="about-cta">
                <Link className="btn-outline" href={localizedPath('hayati', locale)}>
                  {ui.devaminiOku}
                </Link>
              </div>
            )}
          </div>

          {portre && (
            <div className="about-portrait-wrap">
              <div className="about-portrait-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  {...duyarli(portre, '(max-width: 900px) 100vw, 440px')}
                  alt={ui.hayatiPortreAlt ?? 'Süreyya Alper — Müzehhibe'}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
