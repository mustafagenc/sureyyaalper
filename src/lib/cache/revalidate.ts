import { revalidateTag } from 'next/cache'
import { after } from 'next/server'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

import { LOCALES, eserPath, localizedPath, type PageKey } from '@/i18n/config'
import { siteUrl } from '@/lib/site'

import { TAGS_BY_SOURCE, type Tag } from './tags'

const ALL_PAGES: PageKey[] = ['home', 'eserler', 'hayati', 'iletisim', 'aydinlatma']

export const PAGES_BY_TAG: Record<Tag, PageKey[]> = {
  eserler: ['eserler', 'home'],
  anasayfa: ['home', 'hayati'],
  ayarlar: ALL_PAGES,
  ui: ALL_PAGES,
  turler: ['eserler', 'home'],
  media: ALL_PAGES,
  dersler: ['home'],
  hayati: ['hayati', 'home'],
  iletisim: ['iletisim', 'aydinlatma'],
}

export const LLMS_TAGS: Tag[] = ['anasayfa', 'media', 'hayati', 'dersler', 'turler']
export const LLMS_FULL_TAGS: Tag[] = [...LLMS_TAGS, 'eserler', 'ayarlar']
export const AJAN_TAGS: Tag[] = ['anasayfa', 'eserler', 'turler', 'media', 'dersler', 'ayarlar']
export const SITEMAP_TAGS: Tag[] = ['eserler', 'turler', 'hayati', 'media']

export function pathsForTags(tags: Tag[]): string[] {
  const paths = new Set<string>()
  for (const tag of tags) {
    for (const page of PAGES_BY_TAG[tag]) {
      for (const locale of LOCALES) paths.add(localizedPath(page, locale))
    }
  }
  return [...paths]
}

export function pathsForChange(
  source: string,
  doc?: { slug?: unknown } | null,
  previousDoc?: { slug?: unknown } | null,
  eserSlugs: string[] = [],
): string[] {
  const paths = new Set(pathsForTags(TAGS_BY_SOURCE[source] ?? []))
  if ((TAGS_BY_SOURCE[source] ?? []).some((t) => SITEMAP_TAGS.includes(t))) paths.add('/sitemap.xml')
  if ((TAGS_BY_SOURCE[source] ?? []).some((t) => LLMS_TAGS.includes(t))) paths.add('/llms.txt')
  if ((TAGS_BY_SOURCE[source] ?? []).some((t) => LLMS_FULL_TAGS.includes(t))) paths.add('/llms-full.txt')
  if ((TAGS_BY_SOURCE[source] ?? []).some((t) => AJAN_TAGS.includes(t))) paths.add('/ajan.json')

  const eSlugs = [...eserSlugs]
  if (source === 'eserler') {
    for (const d of [doc, previousDoc]) if (typeof d?.slug === 'string' && d.slug) eSlugs.push(d.slug)
  }
  for (const slug of eSlugs) for (const locale of LOCALES) paths.add(eserPath(slug, locale))
  return [...paths]
}

export const ESER_DETAIL_TAGS: Tag[] = ['ayarlar', 'ui', 'media', 'eserler', 'turler']

export function rendersEserDetail(source: string): boolean {
  return (TAGS_BY_SOURCE[source] ?? []).some((t) => ESER_DETAIL_TAGS.includes(t))
}

async function allEserSlugs(req: PayloadRequest | undefined): Promise<string[]> {
  if (!req?.payload?.collections?.eserler) return []
  try {
    const res = await req.payload.find({
      collection: 'eserler',
      select: { slug: true },
      depth: 0,
      pagination: false,
      limit: 0,
      req,
    })
    return res.docs.map((d) => d.slug).filter((s): s is string => typeof s === 'string' && s.length > 0)
  } catch {
    return []
  }
}

async function invalidate(
  source: string,
  req: PayloadRequest | undefined,
  doc?: { slug?: unknown } | null,
  previousDoc?: { slug?: unknown } | null,
): Promise<void> {
  const tags = TAGS_BY_SOURCE[source] ?? []
  for (const tag of tags) {
    try {
      revalidateTag(tag, { expire: 0 })
    } catch {
      // Outside a Next request context (scripts, tests)
    }
  }

  const eserler = rendersEserDetail(source) ? await allEserSlugs(req) : []
  const paths = pathsForChange(source, doc, previousDoc, eserler)
  if (paths.length === 0) return

  const warm = () => warmUp(paths)
  try {
    after(warm)
  } catch {
    setTimeout(warm, 250)
  }
}

function warmUp(paths: string[]): void {
  console.log(`[yenile] ${paths.join(',')}`)
  const base = siteUrl()
  for (const path of paths) {
    try {
      fetch(new URL(path, base).toString()).catch(() => {})
    } catch {
      // ignore
    }
  }
}

export function revalidateHooks(source: string): {
  afterChange: CollectionAfterChangeHook & GlobalAfterChangeHook
  afterDelete: CollectionAfterDeleteHook
} {
  return {
    afterChange: async ({ doc, previousDoc, context, req }) => {
      if (!context?.disableRevalidate) await invalidate(source, req, doc, previousDoc)
      return doc
    },
    afterDelete: async ({ doc, context, req }) => {
      if (!context?.disableRevalidate) await invalidate(source, req, doc)
      return doc
    },
  }
}
