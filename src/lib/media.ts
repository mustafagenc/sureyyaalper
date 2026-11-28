import type { Media } from '@/payload-types'

export function mediaUrl(m: Pick<Media, 'filename' | 'url'> | null | undefined): string | null {
  if (!m) return null
  if (m.url && /^https?:\/\//.test(m.url)) return m.url
  return m.filename ? `/media/${encodeURIComponent(m.filename)}` : null
}

export function kanonikGorselYolu(src: string): string {
  const m = /^https:\/\/[^/]+\.public\.blob\.vercel-storage\.com\/(.+)$/.exec(src)
  return m ? `/media/${m[1]}` : src
}

export function kanonikMediaUrl(m: Pick<Media, 'filename' | 'url'> | null | undefined): string | null {
  if (!m) return null
  if (m.filename) return `/media/${encodeURIComponent(m.filename)}`
  const u = mediaUrl(m)
  return u ? kanonikGorselYolu(u) : null
}
