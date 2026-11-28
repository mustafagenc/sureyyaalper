export type Tag = 'eserler' | 'turler' | 'ayarlar' | 'ui' | 'anasayfa' | 'media' | 'dersler' | 'hayati' | 'iletisim'

/** Which cache tags a content source (collection/global slug) invalidates. */
export const TAGS_BY_SOURCE: Record<string, Tag[]> = {
  eserler: ['eserler', 'anasayfa'],
  teknikler: ['turler', 'eserler', 'anasayfa'],
  'eser-turleri': ['turler', 'eserler', 'anasayfa'],
  media: ['media', 'eserler', 'anasayfa', 'hayati'],
  'site-ayarlari': ['ayarlar'],
  'ui-metinleri': ['ui'],
  anasayfa: ['anasayfa'],
  dersler: ['dersler'],
  hayati: ['hayati'],
  hocalar: ['hayati'],
  iletisim: ['iletisim'],
}
