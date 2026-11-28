// @vitest-environment node
import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import config from '@/payload.config'
import { seed } from '@/seed'
import { SEED_ESERLER } from '@/seed/eserler'
import { SEED_HOCALAR } from '@/seed/hayati'

let payload: Payload

const dbName = () => new URL(process.env.DATABASE_URL ?? 'postgres://x/none').pathname.replace(/^\//, '')

async function wipe() {
  for (const collection of ['dersler', 'eserler', 'hocalar', 'eser-turleri', 'teknikler', 'media', 'users'] as const) {
    await payload.delete({ collection, where: { id: { exists: true } } })
  }
}

describe('seed', () => {
  beforeAll(async () => {
    if (!dbName().endsWith('_test')) {
      throw new Error(`Refusing to run seed test against database "${dbName()}" (name must end with _test)`)
    }
    payload = await getPayload({ config })
    await wipe()
  }, 60_000)

  afterAll(async () => {
    if (dbName().endsWith('_test') && payload) await wipe()
  }, 60_000)

  it('is idempotent and populates all collections and globals in tr, en, ar', async () => {
    const first = await seed(payload)
    const second = await seed(payload)
    expect(first).toEqual({
      eserler: SEED_ESERLER.length,
      dersler: 1,
      hocalar: SEED_HOCALAR.length,
    })
    expect(second).toEqual(first)
    expect((await payload.count({ collection: 'eserler' })).totalDocs).toBe(5)
    expect((await payload.count({ collection: 'hocalar' })).totalDocs).toBe(3)
    expect((await payload.count({ collection: 'dersler' })).totalDocs).toBe(1)
    expect((await payload.count({ collection: 'media' })).totalDocs).toBe(6) // 5 works + 1 portrait

    // Home page selected works
    const homeWorks = await payload.find({
      collection: 'eserler',
      where: { anasayfadaGoster: { equals: true } },
      sort: 'anasayfaSira',
      locale: 'tr',
    })
    expect(homeWorks.docs.length).toBe(5)
    expect(homeWorks.docs[0].baslik).toBe('Klasik Tezhip Çalışması')

    // Translations
    const enWork = await payload.findByID({
      collection: 'eserler',
      id: homeWorks.docs[0].id,
      locale: 'en',
      fallbackLocale: false,
    })
    expect(enWork.baslik).toBe('Classical Tezhip Study')

    const arWork = await payload.findByID({
      collection: 'eserler',
      id: homeWorks.docs[0].id,
      locale: 'ar',
      fallbackLocale: false,
    })
    expect(arWork.baslik).toBe('عمل تذهيب كلاسيكي')

    // Site settings & biography
    const ayarlar = await payload.findGlobal({ slug: 'site-ayarlari', locale: 'tr' })
    expect(ayarlar.eposta).toBe('sureyyaalper@gmail.com')
    expect(ayarlar.telefon).toBe('0532 722 41 03')
    expect(ayarlar.instagram).toBe('https://www.instagram.com/sureyyaalper')
    expect(ayarlar.facebook).toBe('https://www.facebook.com/sureyya.alper')

    const hayati = await payload.findGlobal({ slug: 'hayati', locale: 'tr' })
    expect(hayati.bolumler?.length).toBe(5)
    expect(hayati.portre).toBeTruthy()
  }, 120_000)
})
