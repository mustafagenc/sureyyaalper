import type { GlobalConfig } from 'payload'

import { revalidateHooks } from '@/lib/cache/revalidate'
import { adminWrite, adminRead } from '@/lib/access'

const LABELS = {
  navAnaSayfa: 'Menü: Ana Sayfa',
  navHayati: 'Menü: Hayatı / Hakkında',
  navEserler: 'Menü: Eserler',
  navIletisim: 'Menü: İletişim',
  tumu: 'Tümü',
  tumEserlerOk: 'Tüm eserler (ok ile)',
  olcu: 'Eser künyesi: Ölçü',
  malzeme: 'Eser künyesi: Malzeme / Teknik',
  hattat: 'Eser künyesi: Hat',
  koleksiyon: 'Eser künyesi: Koleksiyon / Sergi',
  eserTarih: 'Eser künyesi: Yıl / Tarih',
  gorunumDuvar: 'Görünüm: Duvar',
  gorunumSirali: 'Görünüm: Sıralı',
  gorunumMuze: 'Görünüm: Müze',
  gorunumEtiket: 'Görünüm: Etiket',
  bosSecim: 'Boş seçim uyarısı',
  logoAlt: 'Logo: alternatif metin',
  menu: 'Menü (mobil menü başlığı)',
  menuAc: 'Menüyü aç',
  menuKapat: 'Menüyü kapat',
  dilSec: 'Dil seç',
  kapat: 'Kapat',
  eserIpucu: 'Eser görüntüleyici: yakınlaştırma ipucu',
  uzaklastir: 'Eser görüntüleyici: Uzaklaştır',
  yakinlastir: 'Eser görüntüleyici: Yakınlaştır',
  sigdir: 'Eser görüntüleyici: Ekrana sığdır',
  eserSor: 'Eser görüntüleyici: Eser hakkında sor',
  onceki: 'Önceki eser',
  sonraki: 'Sonraki eser',
  eserlerBaslik: 'Eserler sayfası başlığı',
  eserlerAciklama: 'Eserler sayfası açıklaması',
  derslerEyebrow: 'Dersler bölümü: üst etiket',
  derslerBaslik: 'Dersler bölümü: başlık',
  derslerAciklama: 'Dersler bölümü: açıklama',
  kontenjan: 'Ders kartı: Kontenjan',
  afisiBuyut: 'Ders kartı: Afişi büyüt',
  bilgiAlmakIcin: 'Ders kartı: Bilgi almak için yazın',
  hayatiBuSayfada: 'Hayatı: "Bu sayfada" (içindekiler)',
  hayatiPortreAlt: 'Hayatı: portre alternatif metni',
  anasayfaHayatiEyebrow: 'Ana sayfa Hakkında bölümü: üst etiket',
  anasayfaHayatiBaslik: 'Ana sayfa Hakkında bölümü: başlık',
  devaminiOku: 'Devamını oku (Hayatı bağlantısı)',
  footerAltBaslik: 'Alt bilgi: unvan satırı',
  footerTelif: 'Alt bilgi: telif',
  footerNot: 'Alt bilgi: geliştirici notu',
} as const

export type UiKey = keyof typeof LABELS
export const UI_KEYS = Object.keys(LABELS) as readonly UiKey[]

export const UiMetinleri: GlobalConfig = {
  slug: 'ui-metinleri',
  label: 'Arayüz metinleri',
  access: { read: adminRead.read, update: adminWrite.update },
  hooks: { afterChange: [revalidateHooks('ui-metinleri').afterChange] },
  fields: UI_KEYS.map((k) => ({ name: k, label: LABELS[k], type: 'text' as const, localized: true })),
}
