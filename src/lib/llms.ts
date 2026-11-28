import { aktifDersler } from '@/components/dersler'
import { toWorks } from '@/components/works'
import { LOCALES, eserPath, localizedPath, type Locale, type PageKey } from '@/i18n/config'
import { SITE_NAME } from '@/lib/seo'
import type { Dersler, Eserler, Hayati, Hocalar, SiteAyarlari, Teknikler } from '@/payload-types'

export type LlmsVeri = {
  base: string
  bugun: string
  aciklama: string
  hayati: Hayati | null
  hocalar: Hocalar[]
  dersler: Dersler[]
  teknikler: Teknikler[]
}

export type LlmsFullVeri = LlmsVeri & {
  eserler: Eserler[]
  ayarlar: SiteAyarlari | null
}

const SAYFALAR: { key: PageKey; ad: string; not: string }[] = [
  { key: 'home', ad: 'Home', not: 'Overview: selected tezhip works, biography summary and classes' },
  { key: 'hayati', ad: 'Biography', not: 'Life, masters, ijazah lineage, publications and international exhibitions' },
  { key: 'eserler', ad: 'Works', not: 'Illumination (tezhip) and miniature works' },
  { key: 'iletisim', ad: 'Contact', not: 'Contact form and social channels' },
  { key: 'aydinlatma', ad: 'Privacy notice', not: 'KVKK privacy notice for the contact form' },
]

const DIL: Record<Locale, string> = { tr: 'Türkçe', en: 'English', ar: 'العربية' }

export const satir = (s: string | null | undefined): string => (s ?? '').replace(/\s+/g, ' ').trim()

type Node = {
  type?: string
  tag?: string
  text?: unknown
  format?: unknown
  listType?: string
  children?: Node[]
  fields?: Record<string, unknown>
}

const str = (v: unknown) => (typeof v === 'string' ? v : '')

function satirIci(nodes: Node[] | undefined, base: string): string {
  return (nodes ?? [])
    .map((n) => {
      if (n.type === 'text') {
        let t = str(n.text)
        const f = typeof n.format === 'number' ? n.format : 0
        if (!t.trim()) return t
        if (f & 16) t = `\`${t}\``
        if (f & 1) t = `**${t}**`
        if (f & 2) t = `*${t}*`
        return t
      }
      if (n.type === 'linebreak') return '\n'
      if (n.type === 'tab') return ' '
      if (n.type === 'link' || n.type === 'autolink') {
        const fields = (n.fields ?? {}) as { url?: string }
        const href = str(fields.url)
        const ic = satirIci(n.children, base)
        if (!href || /^mailto:/i.test(href)) return ic
        return `[${ic}](${href.startsWith('/') ? base + href : href})`
      }
      return satirIci(n.children, base)
    })
    .join('')
}

function liste(node: Node, base: string, derinlik: number): string[] {
  const out: string[] = []
  let i = 0
  const girinti = '  '.repeat(derinlik)
  for (const li of node.children ?? []) {
    const alt = (li.children ?? []).filter((c) => c.type === 'list')
    const ic = satirIci((li.children ?? []).filter((c) => c.type !== 'list'), base).trim()
    if (ic) {
      i += 1
      out.push(`${girinti}${node.listType === 'number' ? `${i}.` : '-'} ${ic.replace(/\n/g, ' ')}`)
    }
    for (const a of alt) out.push(...liste(a, base, derinlik + 1))
  }
  return out
}

export function lexicalMarkdown(
  data: unknown,
  secenek: { base: string; baslikDuzeyi?: number; hocaKartlari?: string },
): string {
  const root = (data as { root?: Node } | null | undefined)?.root
  if (!root) return ''
  const { base, baslikDuzeyi = 2, hocaKartlari = '' } = secenek
  const bloklar: string[] = []
  for (const n of root.children ?? []) {
    switch (n.type) {
      case 'heading': {
        const sira = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].indexOf(n.tag ?? 'h2')
        const duzey = Math.min(6, baslikDuzeyi + Math.max(0, sira - 1))
        const t = satir(satirIci(n.children, base))
        if (t) bloklar.push(`${'#'.repeat(duzey)} ${t}`)
        break
      }
      case 'list': {
        const l = liste(n, base, 0)
        if (l.length) bloklar.push(l.join('\n'))
        break
      }
      case 'quote': {
        const t = satirIci(n.children, base).trim()
        if (t) bloklar.push(t.split('\n').map((s) => `> ${s}`).join('\n'))
        break
      }
      case 'block': {
        const f = n.fields ?? {}
        if (f.blockType === 'oneCikanSoz') {
          const t = satir(str(f.metin))
          if (t) bloklar.push(`> ${t}`)
        } else if (f.blockType === 'hocaKartlari' && hocaKartlari) {
          bloklar.push(hocaKartlari)
        }
        break
      }
      default: {
        const t = satirIci(n.children, base).trim()
        if (t) bloklar.push(t.replace(/\n/g, '  \n'))
      }
    }
  }
  return bloklar.join('\n\n')
}

const E_POSTA = /[A-Z0-9._%+-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)*\.[A-Z]{2,}/gi

export function epostaAyikla(metin: string, izinli: string | null | undefined): string {
  const izin = (izinli ?? '').trim().toLowerCase()
  return metin.replace(E_POSTA, (m) => (izin && m.toLowerCase() === izin ? m : '[e-mail removed]'))
}

function duzMetin(data: unknown): string {
  const yuru = (n: Node): string =>
    n.type === 'text' ? str(n.text) : ` ${(n.children ?? []).map(yuru).join('')} `
  const root = (data as { root?: Node } | null | undefined)?.root
  return root ? satir(yuru(root)) : ''
}

export function biyografiOzeti(hayati: Hayati | null, hocalar: Hocalar[]): string {
  const parcalar: string[] = []
  if (hayati) {
    const giris = satir(hayati.girisCumlesi)
    if (giris) parcalar.push(/[.!?…]$/.test(giris) ? giris : `${giris}.`)
    const ozet = duzMetin(hayati.anasayfaOzet)
    if (ozet) parcalar.push(ozet)
  }
  const adlar = hocalar.map((h) => `${satir(h.ad)}${satir(h.alan) ? ` (${satir(h.alan)})` : ''}`).filter(Boolean)
  if (adlar.length) parcalar.push(`Masters: ${adlar.join('; ')}.`)
  return parcalar.join(' ')
}

const guncelDersler = (dersler: Dersler[], bugun: string): Dersler[] =>
  dersler.filter(
    (d) => d.aktif !== false && (!d.bitis || aktifDersler([{ bitis: String(d.bitis) }], bugun).length > 0),
  )

const dersSatiri = (d: Dersler): string => {
  const ad = [satir(d.kurum), satir(d.baslik)].filter(Boolean).join(' — ')
  const alt = satir(d.altBaslik)
  const zaman = [satir(d.gun), satir(d.saat)].filter(Boolean).join(', ')
  const ayrinti = [zaman, satir(d.yer)].filter(Boolean).join('; ')
  return `${ad}${alt ? ` (${alt})` : ''}${ayrinti ? `: ${ayrinti}` : ''}`
}

const sayfaUrl = (base: string, key: PageKey, l: Locale = 'tr') => base + localizedPath(key, l)

function ustKisim(v: LlmsVeri, ozetli: boolean): string[] {
  const out = [`# ${SITE_NAME}`, '', `> ${v.aciklama}`, '']
  const ozet = ozetli ? biyografiOzeti(v.hayati, v.hocalar) : ''
  if (ozet) out.push(ozet, '')
  out.push(
    `Every page is available in ${LOCALES.map((l) => DIL[l]).join(', ')}. Turkish is the default (no prefix); English and Arabic use the /en and /ar prefixes.`,
    '',
  )
  const turler = v.teknikler.map((t) => satir(t.ad)).filter(Boolean)
  if (turler.length)
    out.push(`Works cover traditional Turkish illumination and miniature arts (${turler.join(', ')}); see [Works](${v.base}${localizedPath('eserler', 'en')}).`, '')
  return out
}

export function llmsTxt(v: LlmsVeri): string {
  const { base } = v
  const out = ustKisim(v, true)

  out.push('## Pages', '')
  for (const { key, ad, not } of SAYFALAR) {
    const diller = LOCALES.map((l) => `[${l}](${sayfaUrl(base, key, l)})`).join(' · ')
    out.push(`- [${ad}](${sayfaUrl(base, key, 'en')}): ${not} (${diller})`)
  }

  const dersler = guncelDersler(v.dersler, v.bugun)
  if (dersler.length) {
    out.push('', '## Classes & Education', '')
    for (const d of dersler) out.push(`- [${dersSatiri(d)}](${sayfaUrl(base, 'home')})`)
    out.push(`- [Inquiries](${sayfaUrl(base, 'iletisim')}?konu=ders): via the contact form`)
  }

  out.push(
    '',
    '## Optional',
    '',
    `- [Full content](${base}/llms-full.txt): full biography, masters, works and classes in one Markdown file`,
    `- [Sitemap](${base}/sitemap.xml): every page and artwork in all languages`,
    '',
  )
  return epostaAyikla(out.join('\n'), null)
}

const alan = (etiket: string, deger: string | null | undefined): string[] => {
  const d = (deger ?? '').split(/\s*\n\s*/).map(satir).filter(Boolean).join('; ')
  return d ? [`- ${etiket}: ${d}`] : []
}

export function llmsFullTxt(v: LlmsFullVeri): string {
  const { base } = v
  const out = ustKisim(v, false)

  const h = v.hayati
  const hocaListesi = v.hocalar
    .map((x) => {
      const ac = satir(x.sayfaAciklama) || satir(x.aciklama)
      return `- **${satir(x.ad)}**${satir(x.alan) ? ` (${satir(x.alan)})` : ''}${ac ? `: ${ac}` : ''}`
    })
    .join('\n')

  if (h) {
    out.push('## Biography (Turkish)', '', `Source: ${sayfaUrl(base, 'hayati')}`, '')
    if (satir(h.girisCumlesi)) out.push(satir(h.girisCumlesi), '')
    const kunye = (h.kunye ?? []).flatMap((k) => alan(satir(k.etiket), k.deger))
    if (kunye.length) out.push(...kunye, '')
    for (const b of h.bolumler ?? []) {
      if (satir(b.baslik)) out.push(`### ${satir(b.baslik)}`, '')
      const md = lexicalMarkdown(b.govde, { base, baslikDuzeyi: 4, hocaKartlari: hocaListesi })
      if (md) out.push(md, '')
    }
    if (satir(h.kapanis)) out.push(`> ${satir(h.kapanis)}`, '')
  }

  if (hocaListesi) out.push('## Masters & Institutions (Turkish)', '', hocaListesi, '')

  const eserler = toWorks(v.eserler)
  if (eserler.length) {
    out.push('## Works (Turkish)', '', `Source: ${sayfaUrl(base, 'eserler')}`, '')
    for (const w of eserler) {
      out.push(`### ${satir(w.baslik)}`, '')
      const ust = [
        `- URL: ${base}${eserPath(w.slug, 'tr')}`,
        ...alan('Techniques', w.teknikler.join(', ')),
        ...alan('Type', w.tur),
        ...alan('Year', w.yil),
        ...alan('Dimensions', w.olcu),
        ...alan('Material', w.malzeme),
        ...alan('Calligraphy', w.hattat),
        ...alan('Collection / Exhibition', w.koleksiyon),
      ]
      if (ust.length) out.push(...ust, '')
      if (w.aciklama) out.push(w.aciklama, '')
    }
  }

  const dersler = guncelDersler(v.dersler, v.bugun)
  if (dersler.length) {
    out.push('## Classes & Education (Turkish)', '')
    for (const d of dersler) {
      out.push(`### ${[satir(d.kurum), satir(d.baslik)].filter(Boolean).join(' — ')}`, '')
      const ust = [
        ...alan('Subtitle', d.altBaslik),
        ...alan('Schedule', d.gun),
        ...alan('Time', d.saat),
        ...alan('Place', d.yer),
        ...alan('Capacity', d.kontenjan),
      ]
      if (ust.length) out.push(...ust, '')
      if (satir(d.aciklama)) out.push(d.aciklama!.trim(), '')
    }
  }

  const a = v.ayarlar
  const eposta = satir(a?.eposta)
  out.push('## Contact', '', `- Contact form: ${sayfaUrl(base, 'iletisim', 'en')}`)
  if (eposta) out.push(`- E-mail: ${eposta}`)
  if (satir(a?.telefon)) out.push(`- Phone: ${satir(a?.telefon)}`)
  out.push(...alan('Instagram', a?.instagram), ...alan('Facebook', a?.facebook), ...alan('YouTube', a?.youtube), '')

  out.push(
    '## Optional',
    '',
    `- [Summary](${base}/llms.txt): the concise index of this site`,
    `- [Sitemap](${base}/sitemap.xml): every page and artwork in all languages`,
    '',
  )
  return epostaAyikla(out.join('\n'), eposta)
}

export const bugunIstanbul = (d = new Date()): string => d.toLocaleDateString('en-CA', { timeZone: 'Europe/Istanbul' })
