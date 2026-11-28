import { describe, expect, it } from 'vitest'

import { eserPath, internalPath, localizedPath, resolvePath } from '@/i18n/config'

describe('i18n routing', () => {
  it('resolves Turkish canonical routes without prefix', () => {
    expect(resolvePath('/')).toEqual({ locale: 'tr', key: 'home' })
    expect(resolvePath('/eserler')).toEqual({ locale: 'tr', key: 'eserler' })
    expect(resolvePath('/hayati')).toEqual({ locale: 'tr', key: 'hayati' })
    expect(resolvePath('/iletisim')).toEqual({ locale: 'tr', key: 'iletisim' })
    expect(resolvePath('/iletisim/aydinlatma')).toEqual({ locale: 'tr', key: 'aydinlatma' })
    expect(resolvePath('/eserler/klasik-tezhip-calismasi')).toEqual({
      locale: 'tr',
      key: 'eser',
      slug: 'klasik-tezhip-calismasi',
    })
  })

  it('redirects /tr prefixed URLs to bare canonical paths', () => {
    expect(resolvePath('/tr')).toEqual({ redirect: '/' })
    expect(resolvePath('/tr/eserler')).toEqual({ redirect: '/eserler' })
    expect(resolvePath('/tr/eserler/altin-varak-sanati')).toEqual({
      redirect: '/eserler/altin-varak-sanati',
    })
  })

  it('resolves English and Arabic routes and detail pages', () => {
    expect(resolvePath('/en')).toEqual({ locale: 'en', key: 'home' })
    expect(resolvePath('/en/works')).toEqual({ locale: 'en', key: 'eserler' })
    expect(resolvePath('/en/biography')).toEqual({ locale: 'en', key: 'hayati' })
    expect(resolvePath('/en/contact')).toEqual({ locale: 'en', key: 'iletisim' })
    expect(resolvePath('/en/contact/privacy')).toEqual({ locale: 'en', key: 'aydinlatma' })
    expect(resolvePath('/ar/works/klasik-tezhip-calismasi')).toEqual({
      locale: 'ar',
      key: 'eser',
      slug: 'klasik-tezhip-calismasi',
    })
    expect(internalPath({ locale: 'en', key: 'eser', slug: 'test-eser' })).toBe('/en/eserler/test-eser')
    expect(localizedPath('iletisim', 'ar')).toBe('/ar/contact')
    expect(eserPath('test-eser', 'en')).toBe('/en/works/test-eser')
  })

  it('returns null for unknown paths', () => {
    expect(resolvePath('/olmayan-sayfa')).toBeNull()
    expect(resolvePath('/en/eserler')).toBeNull()
  })
})
