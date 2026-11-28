export const LOCALES = ['tr', 'en', 'ar'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'tr'

export const dir = (l: Locale): 'ltr' | 'rtl' => (l === 'ar' ? 'rtl' : 'ltr')

export type PageKey = 'home' | 'eserler' | 'hayati' | 'iletisim' | 'aydinlatma'

export const ROUTES: Record<PageKey, Record<Locale, string>> = {
  home: { tr: '', en: '', ar: '' },
  eserler: { tr: 'eserler', en: 'works', ar: 'works' },
  hayati: { tr: 'hayati', en: 'biography', ar: 'biography' },
  iletisim: { tr: 'iletisim', en: 'contact', ar: 'contact' },
  aydinlatma: { tr: 'iletisim/aydinlatma', en: 'contact/privacy', ar: 'contact/privacy' },
}

const SLUG_RE = /^[a-z0-9-]+$/

export const isLocale = (s: string): s is Locale => (LOCALES as readonly string[]).includes(s)

const keyFor = (segment: string, l: Locale): PageKey | null =>
  (Object.keys(ROUTES) as PageKey[]).find((k) => ROUTES[k][l] === segment) ?? null

/** Public URL path for a page in a locale (default locale has no prefix). */
export function localizedPath(key: PageKey, l: Locale): string {
  const seg = ROUTES[key][l]
  const prefix = l === DEFAULT_LOCALE ? '' : `/${l}`
  return `${prefix}/${seg}`.replace(/\/$/, '') || '/'
}

/** Public URL path of a single artwork. */
export function eserPath(slug: string, l: Locale): string {
  return `${localizedPath('eserler', l)}/${slug}`
}

export type Resolved =
  | { locale: Locale; key: PageKey }
  | { locale: Locale; key: 'eser'; slug: string }
  | { redirect: string }

function match(segments: string[], l: Locale, prefixed: boolean): Resolved | null {
  const joined = segments.join('/')
  const key = keyFor(joined, l)
  const detailKey =
    segments.length === 2 && SLUG_RE.test(segments[1]) && segments[0] === ROUTES.eserler[l]
      ? ('eser' as const)
      : null
  const slug = detailKey ? segments[1] : null
  if (!key && !detailKey) return null
  if (prefixed && l === DEFAULT_LOCALE) {
    return {
      redirect: key ? localizedPath(key, l) : eserPath(slug!, l),
    }
  }
  return key ? { locale: l, key } : { locale: l, key: detailKey!, slug: slug! }
}

/**
 * Maps a public pathname to its page, a canonical redirect, or null (404).
 * Trailing slashes are ignored.
 */
export function resolvePath(pathname: string): Resolved | null {
  const parts = pathname.split('/').filter(Boolean)
  const first = parts[0]
  if (first && isLocale(first)) return match(parts.slice(1), first, true)
  return match(parts, DEFAULT_LOCALE, false)
}

/** Internal (rewrite target) route of a resolved page. */
export function internalPath(r: { locale: Locale; key: PageKey | 'eser'; slug?: string }): string {
  if (r.key === 'eser') return `/${r.locale}/eserler/${r.slug}`
  if (r.key === 'home') return `/${r.locale}`
  if (r.key === 'aydinlatma') return `/${r.locale}/iletisim/aydinlatma`
  return `/${r.locale}/${r.key}`
}
