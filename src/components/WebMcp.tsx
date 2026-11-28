'use client'

import { useEffect } from 'react'

type Arac = {
  name: string
  title?: string
  description: string
  inputSchema: Record<string, unknown>
  annotations?: { readOnlyHint?: boolean }
  execute: (input: Record<string, unknown>) => Promise<unknown>
}

type ModelContext = { registerTool: (tool: Arac, options?: { signal?: AbortSignal }) => Promise<unknown> | unknown }

type Veri = {
  eserler: { teknikler: string[] }[]
  dersler: { bitis: string | null }[]
  iletisim: unknown
}

function modelContext(): ModelContext | null {
  if (typeof window === 'undefined' || !window.isSecureContext) return null
  const mc =
    (document as unknown as { modelContext?: ModelContext }).modelContext ??
    (navigator as unknown as { modelContext?: ModelContext }).modelContext
  return mc && typeof mc.registerTool === 'function' ? mc : null
}

let veriSozu: Promise<Veri> | null = null
const veri = (): Promise<Veri> => {
  veriSozu ??= fetch('/ajan.json').then((r) => {
    if (!r.ok) throw new Error(`ajan.json ${r.status}`)
    return r.json() as Promise<Veri>
  })
  return veriSozu
}

const metin = (s: unknown): string => (typeof s === 'string' ? s.trim().toLocaleLowerCase('tr') : '')
const yanit = (data: unknown) => ({ content: [{ type: 'text', text: JSON.stringify(data) }] })

const ARACLAR: Arac[] = [
  {
    name: 'eserleri_listele',
    title: 'Eserleri listele',
    description:
      "List Süreyya Alper's illumination (tezhip) and miniature works (title, techniques, type, year, image URL). Optionally filter by technique.",
    inputSchema: {
      type: 'object',
      properties: { teknik: { type: 'string', description: 'Technique name to filter by, e.g. "Tezhip" (optional)' } },
    },
    annotations: { readOnlyHint: true },
    execute: async ({ teknik }) => {
      const { eserler } = await veri()
      const q = metin(teknik)
      return yanit(q ? eserler.filter((e) => e.teknikler.some((t) => metin(t).includes(q))) : eserler)
    },
  },
  {
    name: 'dersleri_goster',
    title: 'Güncel dersleri göster',
    description:
      'Show current illumination (tezhip) and miniature lessons taught by Süreyya Alper.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => {
      const bugun = new Date().toISOString().slice(0, 10)
      return yanit((await veri()).dersler.filter((d) => !d.bitis || d.bitis.slice(0, 10) >= bugun))
    },
  },
  {
    name: 'iletisim_bilgisi',
    title: 'İletişim bilgileri',
    description: 'Get public contact details and the contact form URL.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => yanit((await veri()).iletisim),
  },
]

export function WebMcp() {
  useEffect(() => {
    const mc = modelContext()
    if (!mc) return
    const ctrl = new AbortController()
    for (const arac of ARACLAR) {
      Promise.resolve()
        .then(() => mc.registerTool(arac, { signal: ctrl.signal }))
        .catch(() => {})
    }
    return () => ctrl.abort()
  }, [])
  return null
}
