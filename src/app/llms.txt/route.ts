import { getAnasayfa, getDersler, getHayati, getHocalar, getTeknikler } from '@/lib/data'
import { bugunIstanbul, llmsTxt } from '@/lib/llms'
import { siteUrl } from '@/lib/site'

export const dynamic = 'force-static'

export async function GET() {
  const [anasayfa, hayati, hocalar, dersler, teknikler] = await Promise.all([
    getAnasayfa('en'),
    getHayati('tr'),
    getHocalar('tr'),
    getDersler('tr'),
    getTeknikler('tr'),
  ])
  const body = llmsTxt({
    base: siteUrl(),
    bugun: bugunIstanbul(),
    aciklama:
      anasayfa.metaAciklama ||
      'Master Turkish illumination (tezhip) and miniature artist Süreyya Alper.',
    hayati,
    hocalar,
    dersler: anasayfa.dersleriGoster === false ? [] : dersler,
    teknikler,
  })
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
