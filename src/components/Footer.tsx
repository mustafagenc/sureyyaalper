import Link from 'next/link'

import { localizedPath } from '@/i18n/config'

import { CerezIzni } from './CerezIzni'
import { GoogleTag } from './GoogleTag'
import { LOGO_SRC } from './logo'
import { navLinks } from './navLinks'
import type { LayoutProps } from './types'

const CREDIT_URL = 'https://mustafagenc.com'
const CREDIT_RE = /mustafa genç/i

/**
 * Geliştirici bağlantısı: karşılıklı bağlantı (reciprocal link) için `nofollow` ve `noreferrer`
 * eklenmez; yalnızca yeni sekme güvenliği için `noopener` ve yazar ilişkisi için `author` verilir.
 * Böylece hem yönlendiren (referrer) bilgisi hem de SEO bağlantı otoritesi eksiksiz aktarılır.
 */
function Credit({ text }: { text: string }) {
  const m = CREDIT_RE.exec(text)
  if (!m) {
    return (
      <>
        {text ? `${text} ` : ''}
        <a href={CREDIT_URL} target="_blank" rel="noopener author" lang="tr">
          Mustafa Genç
        </a>
      </>
    )
  }
  const i = m.index
  const matched = m[0]
  return (
    <>
      {text.slice(0, i)}
      <a href={CREDIT_URL} target="_blank" rel="noopener author" lang="tr">
        {matched}
      </a>
      {text.slice(i + matched.length)}
    </>
  )
}

export function Footer({ locale, ui, ayarlar }: Omit<LayoutProps, 'activeKey'>) {
  return (
    <footer className="site-footer">
      {ayarlar.gaOlcumKimligi && <GoogleTag id={ayarlar.gaOlcumKimligi} />}
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <Link className="footer-logo" href={localizedPath('home', locale)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo-round" src={LOGO_SRC} alt="Süreyya Alper" width={50} height={50} />
            <span className="gold-text footer-title" lang="tr">
              Süreyya Alper
            </span>
          </Link>
          {ui.footerAltBaslik && <p className="footer-sub">{ui.footerAltBaslik}</p>}
        </div>

        <nav className="footer-links" aria-label={ui.menu ?? 'Menü'}>
          {navLinks(locale, ui).map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>

        {(ayarlar.facebook || ayarlar.instagram || ayarlar.youtube) && (
          <div className="social-ic">
            {ayarlar.facebook && (
              <a href={ayarlar.facebook} target="_blank" rel="noopener" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            )}
            {ayarlar.instagram && (
              <a href={ayarlar.instagram} target="_blank" rel="noopener" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            )}
            {ayarlar.youtube && (
              <a href={ayarlar.youtube} target="_blank" rel="noopener" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                  <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
                  <path d="M10.2 9.4v5.2l4.5-2.6z" fill="currentColor" />
                </svg>
              </a>
            )}
          </div>
        )}

        <div className="footer-meta">
          <small className="telif">
            {ui.footerTelif}
            {ayarlar.gaOlcumKimligi && (
              <>
                {' · '}
                <CerezIzni
                  metin={ayarlar.cerez?.metin ?? ''}
                  kabul={ayarlar.cerez?.kabul ?? ''}
                  reddet={ayarlar.cerez?.reddet ?? ''}
                  aydinlatma={ayarlar.cerez?.aydinlatma ?? ''}
                  aydinlatmaHref={localizedPath('aydinlatma', locale)}
                  tercihler={ayarlar.cerez?.tercihler ?? ''}
                />
              </>
            )}
          </small>
          <small className="credit">
            <Credit text={ui.footerNot ?? 'Tasarım ve geliştirme: Mustafa Genç'} />
          </small>
        </div>
      </div>
    </footer>
  )
}
