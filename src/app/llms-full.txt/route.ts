import {
  getAnasayfa,
  getDersler,
  getEserler,
  getHayati,
  getHocalar,
  getSiteAyarlari,
  getTeknikler,
} from '@/lib/data'
import { bugunIstanbul, llmsFullTxt } from '@/lib/llms'
import { siteUrl } from '@/lib/site'

export const dynamic = 'force-static'

export async function GET() {
  const [anasayfa, hayati, hocalar, dersler, teknikler, eserler, ayarlar] = await Promise.all([
    getAnasayfa('en'),
    getHayati('tr'),
    getHocalar('tr'),
    getDersler('tr'),
    getTeknikler('tr'),
    getEserler('tr'),
    getSiteAyarlari('tr'),
  ])
  const body = llmsFullTxt({
    base: siteUrl(),
    bugun: bugunIstanbul(),
    aciklama:
      anasayfa.metaAciklama ||
      'Master Turkish illumination (tezhip) and miniature artist Süreyya Alper.',
    hayati,
    hocalar,
    dersler: anasayfa.dersleriGoster === false ? [] : dersler,
    teknikler,
    eserler,
    ayarlar,
  })
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
