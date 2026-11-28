import { unstable_cache } from 'next/cache'
import { getPayload, type Payload } from 'payload'

import type { Locale } from '@/i18n/config'
import config from '@/payload.config'

import type { Tag } from './cache/tags'

const opts = (locale: Locale) => ({ locale, fallbackLocale: 'tr' as const, depth: 1 })

const plain = <T>(v: T): T => JSON.parse(JSON.stringify(v))

const SURUM = process.env.VERCEL_GIT_COMMIT_SHA || process.env.VERCEL_DEPLOYMENT_ID || 'yerel'

const cached = <A extends unknown[], R>(
  name: string,
  tags: Tag[],
  fn: (...args: A) => Promise<R>,
) =>
  Object.assign(
    unstable_cache(async (...args: A) => plain(await fn(...args)), [name, SURUM], { tags }),
    { tags },
  )

export const getEserler = cached('eserler', ['eserler', 'turler', 'media'], async (locale: Locale) => {
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'eserler',
    sort: 'sira',
    limit: 1000,
    pagination: false,
    ...opts(locale),
  })
  return res.docs
})

export async function findEser(payload: Payload, slug: string, locale: Locale) {
  const res = await payload.find({
    collection: 'eserler',
    where: { slug: { equals: slug } },
    limit: 1,
    pagination: false,
    ...opts(locale),
  })
  return res.docs[0] ?? null
}

export async function findEserSluglari(payload: Payload) {
  const res = await payload.find({
    collection: 'eserler',
    sort: 'sira',
    select: { slug: true },
    depth: 0,
    limit: 1000,
    pagination: false,
  })
  return res.docs.map((d) => d.slug).filter((s): s is string => typeof s === 'string' && s.length > 0)
}

export const getEser = cached('eser', ['eserler', 'turler', 'media'], async (slug: string, locale: Locale) =>
  findEser(await getPayload({ config }), slug, locale),
)

export const getEserSluglari = cached('eser-sluglari', ['eserler'], async () =>
  findEserSluglari(await getPayload({ config })),
)

export const getTeknikler = cached('teknikler', ['turler'], async (locale: Locale) => {
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'teknikler',
    sort: 'sira',
    limit: 1000,
    pagination: false,
    ...opts(locale),
  })
  return res.docs
})

export const getSiteAyarlari = cached('site-ayarlari', ['ayarlar'], async (locale: Locale) => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'site-ayarlari', ...opts(locale) })
})

export const getUi = cached('ui-metinleri', ['ui'], async (locale: Locale) => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'ui-metinleri', ...opts(locale) })
})

export const getAnasayfa = cached('anasayfa', ['anasayfa'], async (locale: Locale) => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'anasayfa', ...opts(locale) })
})

export const getAnasayfaEserleri = cached(
  'anasayfa-eserleri',
  ['eserler', 'anasayfa', 'turler', 'media'],
  async (locale: Locale) => {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'eserler',
      where: { anasayfadaGoster: { equals: true } },
      sort: 'anasayfaSira',
      limit: 1000,
      pagination: false,
      ...opts(locale),
    })
    return res.docs
  },
)

export const getDersler = cached('dersler', ['dersler', 'media'], async (locale: Locale) => {
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'dersler',
    where: { aktif: { equals: true } },
    sort: 'sira',
    limit: 1000,
    pagination: false,
    ...opts(locale),
  })
  return res.docs
})

export async function findHayati(payload: Payload, locale: Locale) {
  return payload.findGlobal({ slug: 'hayati', ...opts(locale) })
}

export async function findHocalar(payload: Payload, locale: Locale) {
  const res = await payload.find({
    collection: 'hocalar',
    sort: 'sira',
    limit: 1000,
    pagination: false,
    ...opts(locale),
  })
  return res.docs
}

export const getHayati = cached('hayati', ['hayati', 'media'], async (locale: Locale) =>
  findHayati(await getPayload({ config }), locale),
)

export const getHocalar = cached('hocalar', ['hayati', 'media'], async (locale: Locale) =>
  findHocalar(await getPayload({ config }), locale),
)

export const getIletisim = cached('iletisim', ['iletisim'], async (locale: Locale) => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'iletisim', ...opts(locale) })
})
