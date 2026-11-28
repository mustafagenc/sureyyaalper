import { describe, expect, it } from 'vitest'

import { MIN_FILL_MS, onKonu, validateContact } from '@/lib/contact'

describe('contact validation & prefill', () => {
  const base = {
    ad: 'Ayşe Yılmaz',
    eposta: 'ayse@example.com',
    konu: 'Eser ve özel tasarım talebi',
    telefon: '0532 000 00 00',
    mesaj: 'Klasik tezhip çalışması hakkında bilgi almak istiyorum.',
    onay: 'on',
    website: '',
    t: '1000',
  }

  it('accepts valid submissions after fill delay', () => {
    const res = validateContact(base, 1000 + MIN_FILL_MS + 500)
    expect(res.ok).toBe(true)
    if (res.ok) {
      expect(res.data.ad).toBe('Ayşe Yılmaz')
      expect(res.data.eposta).toBe('ayse@example.com')
    }
  })

  it('marks honeypot or too-fast submissions as spam', () => {
    expect(validateContact({ ...base, website: 'https://spam.example' }, 10000)).toEqual({
      ok: false,
      reason: 'spam',
    })
    expect(validateContact(base, 1500)).toEqual({
      ok: false,
      reason: 'spam',
    })
  })

  it('selects subject from ?eser= or ?konu= query parameters', () => {
    const konular = [
      { ad: 'Eser ve özel tasarım talebi', anahtar: 'eser' },
      { ad: 'Tezhip ve minyatür dersleri', anahtar: 'ders' },
    ]
    expect(onKonu(konular, { eser: 'Altın Varak Sanatı' })).toBe('Eser ve özel tasarım talebi')
    expect(onKonu(konular, { konu: 'ders' })).toBe('Tezhip ve minyatür dersleri')
  })
})
