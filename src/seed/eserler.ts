export type CeviriDili = 'en' | 'ar'

export const TEKNIK_CEVIRILERI: Record<string, Record<CeviriDili, string>> = {
  Tezhip: { en: 'Tezhip (Illumination)', ar: 'التذهيب' },
  'Altın Varak': { en: 'Gold Leaf', ar: 'ورق الذهب' },
  'Klasik Üslup': { en: 'Classical Style', ar: 'الأسلوب الكلاسيكي' },
  'Çağdaş Yorum': { en: 'Contemporary Interpretation', ar: 'رؤية معاصرة' },
  Müzehhiplik: { en: 'Art of Illumination', ar: 'فن التذهيب' },
}

export const ESER_TURU_CEVIRILERI: Record<string, Record<CeviriDili, string>> = {
  Levha: { en: 'Illuminated Panel', ar: 'لوحة مذهّبة' },
  'Özel Tasarım': { en: 'Original Design', ar: 'تصميم خاص' },
}

export type SeedEser = {
  dosya: string
  baslik: { tr: string; en: string; ar: string }
  aciklama: { tr: string; en: string; ar: string }
  malzeme: { tr: string; en: string; ar: string }
  teknikler: string[]
  tur: string
  anasayfadaGoster: boolean
  anasayfaSira: number
}

export const SEED_ESERLER: SeedEser[] = [
  {
    dosya: 'sureyya-alper-1.jpg',
    baslik: {
      tr: 'Klasik Tezhip Çalışması',
      en: 'Classical Tezhip Study',
      ar: 'عمل تذهيب كلاسيكي',
    },
    aciklama: {
      tr: 'Geleneksel motiflerle süslenmiş, klasik üslubun zarafetini ve oran anlayışını yansıtan müzehhiplik eseri.',
      en: 'An illumination piece adorned with traditional motifs, reflecting the elegance and harmony of the classical Ottoman-Turkish canon.',
      ar: 'عمل فني مزدان بالزخارف التقليدية يعكس أناقة النسب والتناغم في مدرسة التذهيب الكلاسيكية.',
    },
    malzeme: {
      tr: 'Altın varak ve guaj boya',
      en: 'Gold leaf and gouache',
      ar: 'ورق الذهب وألوان الغواش',
    },
    teknikler: ['Tezhip', 'Klasik Üslup'],
    tur: 'Levha',
    anasayfadaGoster: true,
    anasayfaSira: 0,
  },
  {
    dosya: 'sureyya-alper-2.jpg',
    baslik: {
      tr: 'Altın Varak Sanatı',
      en: 'Art of Gold Leaf Illumination',
      ar: 'فن التذهيب بورق الذهب',
    },
    aciklama: {
      tr: 'Ezilmiş altın varak ve ince fırça işçiliğiyle zenginleştirilmiş tezhip çalışması.',
      en: 'An illumination composition enriched with crushed gold leaf and delicate brushwork.',
      ar: 'تكوين تذهيب غنيّ بورق الذهب المصقول ودقة الريشة الرفيعة.',
    },
    malzeme: {
      tr: 'Altın varak ve guaj boya',
      en: 'Gold leaf and gouache',
      ar: 'ورق الذهب وألوان الغواش',
    },
    teknikler: ['Tezhip', 'Altın Varak'],
    tur: 'Levha',
    anasayfadaGoster: true,
    anasayfaSira: 1,
  },
  {
    dosya: 'sureyya-alper-3.jpg',
    baslik: {
      tr: 'Modern Yorumlu Tezhip',
      en: 'Contemporary Tezhip Composition',
      ar: 'تذهيب برؤية معاصرة',
    },
    aciklama: {
      tr: 'Klasiği bozmadan çağdaş tasarım unsurlarıyla harmanlanan özgün tezhip eseri.',
      en: 'An original illumination work blending contemporary design sensibilities while preserving classical principles.',
      ar: 'عمل أصيل يمزج العناصر التصميمية المعاصرة مع الحفاظ على أصول الفن الكلاسيكي.',
    },
    malzeme: {
      tr: 'Altın ve guaj boya',
      en: 'Gold and gouache',
      ar: 'الذهب وألوان الغواش',
    },
    teknikler: ['Tezhip', 'Çağdaş Yorum'],
    tur: 'Özel Tasarım',
    anasayfadaGoster: true,
    anasayfaSira: 2,
  },
  {
    dosya: 'sureyya-alper-4.jpg',
    baslik: {
      tr: 'Renkli Müzehhiplik',
      en: 'Polychrome Illumination',
      ar: 'تذهيب متعدد الألوان',
    },
    aciklama: {
      tr: 'Canlı guaj renkleri ve altın dengesiyle hayat bulan müzehhiplik çalışması.',
      en: 'A vibrant illumination work brought to life through balanced gouache pigments and gold.',
      ar: 'لوحة تذهيب تنبض بالحياة بتناغم الألوان الزاهية مع بريق الذهب.',
    },
    malzeme: {
      tr: 'Altın ve guaj boya',
      en: 'Gold and gouache',
      ar: 'الذهب وألوان الغواش',
    },
    teknikler: ['Tezhip', 'Müzehhiplik'],
    tur: 'Levha',
    anasayfadaGoster: true,
    anasayfaSira: 3,
  },
  {
    dosya: 'sureyya-alper-5.jpg',
    baslik: {
      tr: 'İncelik ve Zarafet',
      en: 'Delicacy and Grace',
      ar: 'الدقة والرهافة',
    },
    aciklama: {
      tr: 'Detay odaklı ince işçilikle ve sabırla ortaya çıkan geleneksel Türk süsleme sanatı eseri.',
      en: 'A refined work of Turkish decorative art crafted with meticulous attention to detail.',
      ar: 'عمل متقن من فنون الزخرفة التركية التقليدية يبرز العناية الفائقة بأدق التفاصيل.',
    },
    malzeme: {
      tr: 'Altın varak ve guaj boya',
      en: 'Gold leaf and gouache',
      ar: 'ورق الذهب وألوان الغواش',
    },
    teknikler: ['Tezhip', 'Altın Varak', 'Klasik Üslup'],
    tur: 'Özel Tasarım',
    anasayfadaGoster: true,
    anasayfaSira: 4,
  },
]
