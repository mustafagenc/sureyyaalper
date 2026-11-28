import path from 'node:path'
import type { Payload } from 'payload'

import { UI_KEYS } from '@/globals/UiMetinleri'
import { LOCALES } from '@/i18n/config'
import { slugify } from '@/lib/slug'

import { SEED_DERSLER } from './dersler'
import { ESER_TURU_CEVIRILERI, SEED_ESERLER, TEKNIK_CEVIRILERI, type CeviriDili } from './eserler'
import { SEED_HAYATI, SEED_HOCALAR, SEED_PORTRE } from './hayati'
import { SEED_ILETISIM } from './iletisim'
import { mediaDosyasiVar } from './media-var'
import { UI_STRINGS } from './ui-metinleri'

const ANASAYFA = {
  tr: {
    heroEyebrow: 'Geleneksel Türk Sanatları Ustası • Müzehhibe',
    heroBaslik: 'Süreyya Alper',
    heroAciklama:
      'Asırlardır süregelen müzehhiplik sanatını modern dokunuşlarla harmanlayarak, her eserde zarafet ve inceliği yaşatan usta bir sanatçı.',
    heroBirincilButon: 'Eserlerini İnceleyin',
    heroIkincilButon: 'İletişime Geçin',
    eserlerEyebrow: 'Seçme Eserler',
    eserlerBaslik: 'Eserleri',
    eserlerAciklama: 'Geleneksel müzehhiplik sanatının güzelliklerini modern yorumlarla buluşturan eserler',
    metaAciklama:
      "Geleneksel müzehhiplik sanatını modern yorumlarla harmanlayan usta sanatçı Süreyya Alper'in tezhip ve minyatür eserlerini, biyografisini ve çalışmalarını keşfedin.",
  },
  en: {
    heroEyebrow: 'Master of Traditional Turkish Arts • Illuminator (Müzehhibe)',
    heroBaslik: 'Süreyya Alper',
    heroAciklama:
      'A master artist blending the centuries-old art of illumination with contemporary touches, keeping grace and delicacy alive in every work.',
    heroBirincilButon: 'Explore Works',
    heroIkincilButon: 'Get in Touch',
    eserlerEyebrow: 'Selected Works',
    eserlerBaslik: 'Selected Works',
    eserlerAciklama: 'Illumination works uniting the beauty of traditional Turkish tezhip with contemporary expression',
    metaAciklama:
      "Discover the tezhip and miniature works, biography and artistic journey of master Turkish illuminator Süreyya Alper.",
  },
  ar: {
    heroEyebrow: 'أستاذة الفنون التركية التقليدية • فنانة التذهيب',
    heroBaslik: 'Süreyya Alper',
    heroAciklama:
      'فنانة قديرة تمزج فن التذهيب العريق بلمسات معاصرة، لتُحيي الأناقة والدقة في كل عمل فني.',
    heroBirincilButon: 'استعرض الأعمال',
    heroIkincilButon: 'تواصل معنا',
    eserlerEyebrow: 'أعمال مختارة',
    eserlerBaslik: 'أعمالها الفنية',
    eserlerAciklama: 'أعمال تجمع جماليات فن التذهيب التقليدي بالرؤى المعاصرة',
    metaAciklama:
      'اكتشف أعمال التذهيب والمنمنمات والسيرة الفنية للفنانة القديرة ثريا ألبير.',
  },
} satisfies Record<(typeof LOCALES)[number], Record<string, string>>

const CEREZ = {
  tr: {
    metin:
      "Sitenin nasıl kullanıldığını anlamak için Google Analytics kullanıyoruz. Analiz çerezleri yalnızca izin verirseniz yazılır; izin vermezseniz Google'a çerezsiz, sizi tanımlamayan ölçüm sinyalleri gider.",
    kabul: 'Kabul ediyorum',
    reddet: 'Reddediyorum',
    aydinlatma: 'Aydınlatma metni',
    tercihler: 'Çerez tercihleri',
  },
  en: {
    metin:
      'We use Google Analytics to understand how the site is used. Analytics cookies are set only with your permission; if you decline, Google receives only cookieless signals.',
    kabul: 'Accept',
    reddet: 'Decline',
    aydinlatma: 'Privacy notice',
    tercihler: 'Cookie preferences',
  },
  ar: {
    metin:
      'نستخدم Google Analytics لفهم كيفية استخدام الموقع. لا تُحفظ ملفات تعريف الارتباط التحليلية إلا بإذنك.',
    kabul: 'أوافق',
    reddet: 'أرفض',
    aydinlatma: 'إشعار الخصوصية',
    tercihler: 'تفضيلات ملفات تعريف الارتباط',
  },
} satisfies Record<(typeof LOCALES)[number], Record<string, string>>

const ctx = () => ({ disableRevalidate: true })
const LOCALE = 'tr' as const
const CEVIRI_DILLERI: CeviriDili[] = ['en', 'ar']

export type SeedResult = { eserler: number; dersler: number; hocalar: number }

async function upsertByAd(
  payload: Payload,
  collection: 'eser-turleri' | 'teknikler',
  ad: string,
  extra: { sira?: number } = {},
) {
  const found = await payload.find({
    collection,
    where: { ad: { equals: ad } },
    locale: LOCALE,
    limit: 1,
    depth: 0,
  })
  if (found.docs[0]) return found.docs[0].id
  const created = await payload.create({
    collection,
    data: { ad, ...extra },
    locale: LOCALE,
    context: ctx(),
  })
  return created.id
}

async function upsertMedia(
  payload: Payload,
  imgRoot: string,
  filename: string,
  alt: { tr: string; en: string; ar: string },
) {
  const mediaDir = path.resolve(process.cwd(), process.env.MEDIA_DIR || 'public/media')
  const found = await payload.find({
    collection: 'media',
    where: { filename: { equals: filename } },
    limit: 1,
    depth: 0,
  })
  const doc = found.docs[0]
  if (doc && (await mediaDosyasiVar(doc, mediaDir))) return doc.id
  if (doc) await payload.delete({ collection: 'media', id: doc.id, context: ctx() })
  const dosya = path.resolve(process.cwd(), imgRoot, filename)
  const created = await payload.create({
    collection: 'media',
    data: { alt: alt.tr },
    locale: LOCALE,
    filePath: dosya,
    context: ctx(),
  })
  for (const dil of CEVIRI_DILLERI) {
    await payload.update({
      collection: 'media',
      id: created.id,
      data: { alt: alt[dil] },
      locale: dil,
      context: ctx(),
    })
  }
  return created.id
}

function slugsFor(titles: string[]): string[] {
  const seen = new Map<string, number>()
  return titles.map((t) => {
    const base = slugify(t)
    const n = (seen.get(base) ?? 0) + 1
    seen.set(base, n)
    return n === 1 ? base : `${base}-${n}`
  })
}

export async function seedEserler(
  payload: Payload,
  opts: { imgRoot?: string } = {},
): Promise<number> {
  const imgRoot = opts.imgRoot ?? 'src/seed/img'
  const teknikIds = new Map<string, number | string>()
  const turIds = new Map<string, number | string>()

  for (const e of SEED_ESERLER) {
    for (const t of e.teknikler) {
      if (!teknikIds.has(t)) {
        const id = await upsertByAd(payload, 'teknikler', t, { sira: teknikIds.size })
        teknikIds.set(t, id)
        const ceviri = TEKNIK_CEVIRILERI[t]
        if (ceviri) {
          for (const dil of CEVIRI_DILLERI) {
            await payload.update({
              collection: 'teknikler',
              id,
              data: { ad: ceviri[dil] },
              locale: dil,
              context: ctx(),
            })
          }
        }
      }
    }
    if (e.tur && !turIds.has(e.tur)) {
      const id = await upsertByAd(payload, 'eser-turleri', e.tur)
      turIds.set(e.tur, id)
      const ceviri = ESER_TURU_CEVIRILERI[e.tur]
      if (ceviri) {
        for (const dil of CEVIRI_DILLERI) {
          await payload.update({
            collection: 'eser-turleri',
            id,
            data: { ad: ceviri[dil] },
            locale: dil,
            context: ctx(),
          })
        }
      }
    }
  }

  const eserSlugs = slugsFor(SEED_ESERLER.map((e) => e.baslik.tr))
  for (const [i, e] of SEED_ESERLER.entries()) {
    const slug = eserSlugs[i]
    const gorsel = await upsertMedia(payload, imgRoot, e.dosya, e.baslik)
    const mevcut = await payload.find({
      collection: 'eserler',
      where: { slug: { equals: slug } },
      locale: LOCALE,
      limit: 1,
      depth: 0,
    })

    const trVeri = {
      baslik: e.baslik.tr,
      slug,
      gorsel,
      teknikler: e.teknikler.map((t) => teknikIds.get(t)),
      tur: turIds.get(e.tur) ?? null,
      aciklama: e.aciklama.tr,
      malzeme: e.malzeme.tr,
      sira: i,
      anasayfadaGoster: e.anasayfadaGoster,
      anasayfaSira: e.anasayfaSira,
    }

    let eserId: number | string
    if (mevcut.docs[0]) {
      const updated = await payload.update({
        collection: 'eserler',
        id: mevcut.docs[0].id,
        data: trVeri as never,
        locale: LOCALE,
        context: ctx(),
      })
      eserId = updated.id
    } else {
      const created = await payload.create({
        collection: 'eserler',
        data: trVeri as never,
        locale: LOCALE,
        context: ctx(),
      })
      eserId = created.id
    }

    for (const dil of CEVIRI_DILLERI) {
      await payload.update({
        collection: 'eserler',
        id: eserId,
        data: {
          baslik: e.baslik[dil],
          aciklama: e.aciklama[dil],
          malzeme: e.malzeme[dil],
        },
        locale: dil,
        context: ctx(),
      })
    }
  }

  return SEED_ESERLER.length
}

export async function seed(
  payload: Payload,
  opts: { imgRoot?: string } = {},
): Promise<SeedResult> {
  const imgRoot = opts.imgRoot ?? 'src/seed/img'

  const email = process.env.SEED_ADMIN_EMAIL
  const password = process.env.SEED_ADMIN_PASSWORD
  if (!email || !password) throw new Error('SEED_ADMIN_EMAIL ve SEED_ADMIN_PASSWORD ayarlanmalıdır.')
  const existing = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
    depth: 0,
  })
  if (!existing.docs[0]) {
    await payload.create({ collection: 'users', data: { email, password }, context: ctx() })
  }

  const eserlerCount = await seedEserler(payload, { imgRoot })

  // Dersler
  for (const [i, d] of SEED_DERSLER.entries()) {
    const trData = {
      kurum: d.kurum.tr,
      baslik: d.baslik.tr,
      altBaslik: d.altBaslik.tr,
      aciklama: d.aciklama.tr,
      gun: d.gun.tr,
      saat: d.saat || null,
      yer: d.yer.tr,
      kontenjan: d.kontenjan.tr,
      aktif: true,
      bitis: d.bitis ? `${d.bitis}T00:00:00.000Z` : null,
      sira: i,
    }
    const found = await payload.find({
      collection: 'dersler',
      where: { and: [{ kurum: { equals: d.kurum.tr } }, { baslik: { equals: d.baslik.tr } }] },
      locale: LOCALE,
      limit: 1,
      depth: 0,
    })
    let dersId: number | string
    if (found.docs[0]) {
      const updated = await payload.update({
        collection: 'dersler',
        id: found.docs[0].id,
        data: trData,
        locale: LOCALE,
        context: ctx(),
      })
      dersId = updated.id
    } else {
      const created = await payload.create({
        collection: 'dersler',
        data: trData,
        locale: LOCALE,
        context: ctx(),
      })
      dersId = created.id
    }
    for (const dil of CEVIRI_DILLERI) {
      await payload.update({
        collection: 'dersler',
        id: dersId,
        data: {
          kurum: d.kurum[dil],
          baslik: d.baslik[dil],
          altBaslik: d.altBaslik[dil],
          aciklama: d.aciklama[dil],
          gun: d.gun[dil],
          yer: d.yer[dil],
          kontenjan: d.kontenjan[dil],
        },
        locale: dil,
        context: ctx(),
      })
    }
  }

  // Hocalar
  for (const [i, h] of SEED_HOCALAR.entries()) {
    const trData = {
      ad: h.ad.tr,
      alan: h.alan.tr,
      aciklama: h.aciklama.tr,
      sayfaAciklama: h.aciklama.tr,
      sira: i,
    }
    const found = await payload.find({
      collection: 'hocalar',
      where: { ad: { equals: h.ad.tr } },
      locale: LOCALE,
      limit: 1,
      depth: 0,
    })
    let hocaId: number | string
    if (found.docs[0]) {
      const updated = await payload.update({
        collection: 'hocalar',
        id: found.docs[0].id,
        data: trData,
        locale: LOCALE,
        context: ctx(),
      })
      hocaId = updated.id
    } else {
      const created = await payload.create({
        collection: 'hocalar',
        data: trData,
        locale: LOCALE,
        context: ctx(),
      })
      hocaId = created.id
    }
    for (const dil of CEVIRI_DILLERI) {
      await payload.update({
        collection: 'hocalar',
        id: hocaId,
        data: {
          ad: h.ad[dil],
          alan: h.alan[dil],
          aciklama: h.aciklama[dil],
          sayfaAciklama: h.aciklama[dil],
        },
        locale: dil,
        context: ctx(),
      })
    }
  }

  // Hayatı Global
  const portreId = await upsertMedia(payload, imgRoot, SEED_PORTRE.file, SEED_PORTRE.alt)
  await payload.updateGlobal({
    slug: 'hayati',
    data: { ...SEED_HAYATI.tr, portre: portreId } as never,
    locale: LOCALE,
    context: ctx(),
  })
  for (const dil of CEVIRI_DILLERI) {
    await payload.updateGlobal({
      slug: 'hayati',
      data: SEED_HAYATI[dil] as never,
      locale: dil,
      context: ctx(),
    })
  }

  // Site Ayarları Global
  await payload.updateGlobal({
    slug: 'site-ayarlari',
    data: {
      eposta: 'sureyyaalper@gmail.com',
      formHedefEposta: 'sureyyaalper@gmail.com',
      telefon: '0532 722 41 03',
      instagram: 'https://www.instagram.com/sureyyaalper',
      facebook: 'https://www.facebook.com/sureyya.alper',
    },
    locale: LOCALE,
    context: ctx(),
  })
  for (const locale of LOCALES) {
    await payload.updateGlobal({
      slug: 'site-ayarlari',
      data: { cerez: CEREZ[locale] },
      locale,
      context: ctx(),
    })
  }

  // İletişim Global
  for (const locale of LOCALES) {
    await payload.updateGlobal({
      slug: 'iletisim',
      data: SEED_ILETISIM[locale] as never,
      locale,
      context: ctx(),
    })
  }

  // Anasayfa Global
  for (const locale of LOCALES) {
    await payload.updateGlobal({
      slug: 'anasayfa',
      data: { ...ANASAYFA[locale], ...(locale === 'tr' ? { dersleriGoster: true } : {}) },
      locale,
      context: ctx(),
    })
  }

  // UI Metinleri Global
  for (const locale of LOCALES) {
    await payload.updateGlobal({
      slug: 'ui-metinleri',
      data: Object.fromEntries(UI_KEYS.map((key) => [key, UI_STRINGS[key][locale]])),
      locale,
      context: ctx(),
    })
  }

  return {
    eserler: eserlerCount,
    dersler: SEED_DERSLER.length,
    hocalar: SEED_HOCALAR.length,
  }
}
