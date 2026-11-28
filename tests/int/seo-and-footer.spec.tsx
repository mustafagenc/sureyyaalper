import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Footer } from '@/components/Footer'
import { sayfaMeta } from '@/lib/seo'
import type { SiteAyarlari, UiMetinleri } from '@/payload-types'

describe('Footer reciprocal link & SEO metadata', () => {
  it('renders developer credit linking to mustafagenc.com without nofollow or noreferrer', () => {
    const ui = {
      navAnaSayfa: 'Ana Sayfa',
      navHayati: 'Hakkında',
      navEserler: 'Eserler',
      navIletisim: 'İletişim',
      footerAltBaslik: 'Geleneksel Türk Sanatları • Müzehhiplik',
      footerTelif: '© 2026 Süreyya Alper',
      footerNot: 'Tasarım ve geliştirme: Mustafa Genç',
    } as UiMetinleri
    const ayarlar = {
      id: 1,
      instagram: 'https://www.instagram.com/sureyyaalper',
      facebook: 'https://www.facebook.com/sureyya.alper',
    } as SiteAyarlari

    const { container } = render(<Footer locale="tr" ui={ui} ayarlar={ayarlar} />)
    const devLink = container.querySelector('a[href="https://mustafagenc.com"]')
    expect(devLink).not.toBeNull()
    expect(devLink?.textContent).toBe('Mustafa Genç')
    expect(devLink?.getAttribute('target')).toBe('_blank')
    const rel = devLink?.getAttribute('rel') ?? ''
    expect(rel).toContain('noopener')
    expect(rel).not.toContain('nofollow')
    expect(rel).not.toContain('noreferrer')
  })

  it('builds canonical and hreflang alternates for all 3 locales', () => {
    const meta = sayfaMeta({
      locale: 'tr',
      yol: (l) => (l === 'tr' ? '/eserler' : `/${l}/works`),
      baslik: 'Eserleri',
      aciklama: 'Tezhip çalışmaları',
    })
    expect(meta.alternates?.languages).toMatchObject({
      tr: expect.stringMatching(/\/eserler$/),
      en: expect.stringMatching(/\/en\/works$/),
      ar: expect.stringMatching(/\/ar\/works$/),
      'x-default': expect.stringMatching(/\/eserler$/),
    })
  })
})
