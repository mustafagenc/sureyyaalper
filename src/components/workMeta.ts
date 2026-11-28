export function workMeta(e: {
  teknikler: string[]
  tur?: string | null
  yil?: string | null
}): string[] {
  return [e.teknikler.filter(Boolean).join(' · '), e.tur, e.yil]
    .map((s) => (s ?? '').trim())
    .filter(Boolean)
}
