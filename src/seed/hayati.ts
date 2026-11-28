import { block, p, root, text, ul } from './lexical'

export const SEED_PORTRE = {
  file: 'sureyya-alper.jpg',
  alt: {
    tr: 'Süreyya Alper — Müzehhibe',
    en: 'Süreyya Alper — Master Illuminator',
    ar: 'ثريا ألبير — فنانة التذهيب',
  },
}

export const SEED_HOCALAR = [
  {
    ad: { tr: 'Ülker Erke', en: 'Ülker Erke', ar: 'أولكر إركه (Ülker Erke)' },
    alan: {
      tr: 'Tezhip ve Minyatür · İcazet (1995)',
      en: 'Tezhip & Miniature · Ijazah (1995)',
      ar: 'التذهيب والمنمنمات · إجازة (1995)',
    },
    aciklama: {
      tr: 'Ord. Prof. Dr. A. Süheyl Ünver ekolünün önde gelen temsilcilerinden; 1995 yılında Süreyya Alper’e tezhip icazetini vermiştir.',
      en: 'One of the foremost masters of the Ord. Prof. Dr. A. Süheyl Ünver school; granted Süreyya Alper her tezhip ijazah in 1995.',
      ar: 'من أبرز أساتذة مدرسة البروفيسور أ. سهيل أونفر؛ منحت ثريا ألبير إجازتها في التذهيب عام 1995.',
    },
  },
  {
    ad: { tr: 'Gülbün Mesara', en: 'Gülbün Mesara', ar: 'كولبون مسارا (Gülbün Mesara)' },
    alan: {
      tr: 'Tezhip · İcazet (1995)',
      en: 'Tezhip (Illumination) · Ijazah (1995)',
      ar: 'التذهيب · إجازة (1995)',
    },
    aciklama: {
      tr: 'Türk tezhip sanatının duayen isimlerinden; Ülker Erke ile birlikte 1995 yılında Süreyya Alper’in icazetini tevdi etmiştir.',
      en: 'A distinguished master of Turkish illumination who co-conferred Süreyya Alper’s ijazah in 1995 alongside Ülker Erke.',
      ar: 'من رائدات فن التذهيب التركي؛ شاركت في منح ثريا ألبير إجازتها الفنية عام 1995.',
    },
  },
  {
    ad: {
      tr: 'Ord. Prof. Dr. A. Süheyl Ünver Nakışhanesi',
      en: 'Ord. Prof. Dr. A. Süheyl Ünver Atelier',
      ar: 'مرسم البروفيسور أ. سهيل أونفر',
    },
    alan: {
      tr: 'Sanat Temeli · Başlangıç (1992)',
      en: 'Artistic Foundation · Begun (1992)',
      ar: 'التأسيس الفني · البداية (1992)',
    },
    aciklama: {
      tr: 'Süreyya Alper’in 1992 yılında tezhip çalışmalarına başladığı, klasik Türk süsleme sanatlarının köklü eğitim ocağı.',
      en: 'The historic workshop of classical Turkish decorative arts where Süreyya Alper began her tezhip training in 1992.',
      ar: 'الصرح العريق للفنون الزخرفية التركية الكلاسيكية الذي بدأت فيه ثريا ألبير دراستها للتذهيب عام 1992.',
    },
  },
]

export const SEED_HAYATI = {
  tr: {
    girisCumlesi:
      'Geleneksel Türk tezhip ve minyatür sanatını koruma, ince işçilikle çağdaş yorumlarla buluşturma ve gelecek kuşaklara aktarma tutkusuyla üretimini sürdüren müzehhibe ve eğitmen.',
    kunye: [
      { etiket: 'Doğum', deger: '1967, İstanbul' },
      {
        etiket: 'Eğitim',
        deger:
          'Anadolu Üniversitesi AÖF Halkla İlişkiler ve Reklamcılık\nOrd. Prof. Dr. A. Süheyl Ünver Nakışhanesi (1992)',
      },
      { etiket: 'İcazet', deger: '1995 — Ülker Erke ve Gülbün Mesara' },
      { etiket: 'Malzeme & Teknik', deger: 'Altın varak, guaj boya · Tezhip, minyatür ve kalem işi' },
      {
        etiket: 'Eğitmenlik',
        deger:
          'Amasya (2008–2010)\nHatay Valiliği Halk Eğitim Merkezi (2010–2017)\nİstanbul Mimsanat Akademisi (2011–günümüz)',
      },
      {
        etiket: 'Sergiler',
        deger:
          "70'in üzerinde ulusal karma sergi\nFloransa Bienali (2015) · ABD/DCA (2016) · Marsilya Consul Art (2019)",
      },
    ],
    bolumler: [
      {
        baslik: 'Sanat Yolculuğunun Başlangıcı ve İcazet',
        govde: root(
          p(
            text(
              "Süreyya Alper, 1967 yılında İstanbul'da dünyaya geldi. Anadolu Üniversitesi Açıköğretim Fakültesi Halkla İlişkiler ve Reklamcılık Bölümü'nden mezun oldu. Tezhip çalışmalarına 1992 yılında, klasik Türk süsleme sanatlarının en köklü merkezlerinden biri olan Ord. Prof. Dr. A. Süheyl Ünver Nakışhanesi'nde başladı.",
            ),
          ),
          p(
            text(
              'Usta-çırak geleneğinin titiz disiplini içinde sürdürdüğü eğitimini tamamlayarak 1995 yılında değerli hocaları Ülker Erke ve Gülbün Mesara’dan tezhip icazetini aldı.',
            ),
          ),
          block('seed-hoca-kartlari', { blockType: 'hocaKartlari' }),
        ),
        baglantilar: [],
      },
      {
        baslik: 'Özgün Üslubu ve Sanat Felsefesi',
        govde: root(
          p(
            text(
              'Eserlerinde ağırlıklı olarak geleneksel tezhip sanatının asli malzemeleri olan altın ve guaj boya kullanan Süreyya Alper, tarihsel estetiğe sadık kalırken çağdaş duyarlılıklarla konuşan özgün bir üslup geliştirmiştir.',
            ),
          ),
          block('seed-soz-uslup', {
            blockType: 'oneCikanSoz',
            metin: 'Klasiği bozmadan, çağa uygun yeniliklerle eserleri ince işçilikle üretmek ve tezhibi ileri tarihlere taşımak.',
          }),
          p(
            text(
              'Her fırça darbesi ve her altın varak dokunuşu, tezhip sanatının yalnızca geçmişe ait bir miras değil; yaşayan, gelişen ve günümüz insanına hitap eden zarif bir sanat formu olduğunu ortaya koyar.',
            ),
          ),
        ),
        baglantilar: [{ etiket: 'Eserlerini inceleyin →', sayfa: 'eserler' as const }],
      },
      {
        baslik: 'Eğitimcilik ve Kültürel Miras Çalışmaları',
        govde: root(
          p(
            text(
              "Sanat üretimini gelecek kuşakları yetiştirme sorumluluğuyla birlikte yürüten Süreyya Alper, 2008–2010 yılları arasında Amasya'da, 2010–2017 yılları arasında ise Hatay Valiliği Halk Eğitim Merkezi'nde tezhip ve minyatür dersleri verdi. 2011 yılından bu yana İstanbul Mimsanat Akademisi'nde eğitmenlik görevini sürdürmektedir.",
            ),
          ),
          p(
            text(
              "Eğitim kariyerindeki önemli uygulamalardan biri olarak öğrencileriyle birlikte Hatay Kurşunlu Han Camii'nin kalem işi ve tezhip çalışmalarını gerçekleştirmiş; geleneksel sanat eğitimini somut kültürel mirasın korunmasıyla buluşturmuştur.",
            ),
          ),
        ),
        baglantilar: [],
      },
      {
        baslik: 'Yayınlar ve Kültürel Belgeleme Katkıları',
        govde: root(
          p(
            text(
              'Tasarımları, minyatürleri ve araştırmalarıyla sanat, tarih ve mimari arasında köprü kuran çok sayıda yayına katkıda bulundu. Hatay Valiliği tarafından yayımlanan "Sanat, Tarih ve Doğasıyla HATAY Tarihinin Süslemelere Yansıması" adlı eserin ortak yazarıdır. Ayrıca 2002–2012 yılları arasında Uluslararası Tıp Tarihi Kongresi için hazırlanan on kitapta Türk Süsleme Sanatları çalışmalarıyla yer aldı:',
            ),
          ),
          ul(
            '2010 — Bezemeleri ve Minyatürleri ile Osmanlı Çeşmeleri',
            '2009 — Ege Yöresinin Mimari Tasvirli Osmanlı Taşları',
            "2008 — Konya'daki Selçuklu Osmanlı Mimari Eserleri ve Bezemeleri",
            '2007 — Amasya Selçuklu Osmanlı Mimarisi ve Bezemeleri',
            '2007 — Kayseri Selçuklu Osmanlı Mimarisi ve Bezemeleri',
            '2005 — Divriği Ulu Camii ve Darüşşifası Taş Bezemeleri',
            '2002 — 38. Uluslararası Tıp Tarihi Kongresi: Minyatürlerle Tıp Tarihi Sergisi',
            '2002 — 38. Uluslararası Tıp Tarihi Kongresi: Yazma Eserlerden Tıbbi Bitki, Hayvan ve Hammadde Sergisi',
          ),
        ),
        baglantilar: [],
      },
      {
        baslik: 'Ulusal ve Uluslararası Sergiler',
        govde: root(
          p(
            text(
              "Bugüne kadar 70'in üzerinde ulusal karma sergiye katılan sanatçının eserleri; müzeler, kamu kurumları ve özel koleksiyonlarda yer almaktadır. Türk tezhip sanatını uluslararası sanat platformlarında da başarıyla temsil etmiştir:",
            ),
          ),
          ul(
            '2019 — Consul Art 2019, Exposition des Oeuvres des Consulats de Marseille (Marsilya, Fransa)',
            '2016 — Amerika / DCA Sergisi (ABD)',
            "2015 — Biennale Internazionale d'Arte Contemporanea di Firenze / Floransa Bienali (Floransa, İtalya)",
          ),
        ),
        baglantilar: [{ etiket: 'İletişime geçin →', sayfa: 'iletisim' as const }],
      },
    ],
    kapanis: 'Sanat, hayatın güzelliklerini keşfetme yolculuğudur.',
    anasayfaOzet: root(
      p(
        text(
          'Müzehhiplik sanatına olan tutkusu, geleneksel Türk sanatlarının bu nadide dalını yaşatma arzusundan doğmuştur. Her fırça darbesi, her altın varak parçası, asırlık bir geleneğin modern yorumudur.',
        ),
      ),
      p(
        text(
          'Çalışmalarında klasik motiflerden ilham alırken, çağdaş estetik anlayışını da harmanlayarak benzersiz eserler ortaya çıkarmaktadır. Her proje, müzehhiplik sanatının incelikli dünyasına açılan bir kapıdır.',
        ),
      ),
    ),
    anasayfaSoz: 'Klasiği bozmadan çağa uygun yeniliklerle tezhibi ileri tarihlere taşımak.',
  },
  en: {
    girisCumlesi:
      'Master Turkish illuminator (müzehhibe) and educator dedicated to preserving classical tezhip and miniature arts, enriching them with refined contemporary expression, and passing them on to new generations.',
    kunye: [
      { etiket: 'Born', deger: '1967, Istanbul' },
      {
        etiket: 'Education',
        deger: 'Anadolu University — Public Relations & Advertising\nOrd. Prof. Dr. A. Süheyl Ünver Atelier (1992)',
      },
      { etiket: 'Ijazah', deger: '1995 — Ülker Erke & Gülbün Mesara' },
      { etiket: 'Medium & Craft', deger: 'Gold leaf, gouache · Tezhip, miniature & architectural hand-painting' },
      {
        etiket: 'Teaching',
        deger:
          'Amasya (2008–2010)\nHatay Public Education Center (2010–2017)\nIstanbul Mimsanat Academy (2011–present)',
      },
      {
        etiket: 'Exhibitions',
        deger: 'Over 70 national group exhibitions\nFlorence Biennale (2015) · USA/DCA (2016) · Consul Art Marseille (2019)',
      },
    ],
    bolumler: [
      {
        baslik: 'Artistic Beginnings and Ijazah',
        govde: root(
          p(
            text(
              'Born in Istanbul in 1967, Süreyya Alper graduated from Anadolu University in Public Relations and Advertising. She began her illumination (tezhip) studies in 1992 at the prestigious Ord. Prof. Dr. A. Süheyl Ünver Atelier.',
            ),
          ),
          p(
            text(
              'Training within the centuries-old master-apprentice tradition, she received her official ijazah (diploma of mastery) in 1995 from esteemed masters Ülker Erke and Gülbün Mesara.',
            ),
          ),
          block('seed-hoca-kartlari', { blockType: 'hocaKartlari' }),
        ),
        baglantilar: [],
      },
      {
        baslik: 'Distinctive Style and Philosophy',
        govde: root(
          p(
            text(
              'Working primarily with genuine gold leaf and gouache, Süreyya Alper honors historical Ottoman-Turkish aesthetics while introducing subtle contemporary innovations.',
            ),
          ),
          block('seed-soz-uslup', {
            blockType: 'oneCikanSoz',
            metin: 'Producing works with fine craftsmanship and contemporary renewals without distorting the classical canon—carrying tezhip into the future.',
          }),
          p(
            text(
              'Her meticulous attention to detail keeps illumination alive not merely as a historical artifact, but as an evolving, resonant art form.',
            ),
          ),
        ),
        baglantilar: [{ etiket: 'Explore her works →', sayfa: 'eserler' as const }],
      },
      {
        baslik: 'Teaching and Cultural Heritage Restoration',
        govde: root(
          p(
            text(
              'Committed to training future artists, Alper taught tezhip and miniature in Amasya (2008–2010) and at the Hatay Governorship Public Education Center (2010–2017). Since 2011, she has been teaching at Istanbul Mimsanat Academy.',
            ),
          ),
          p(
            text(
              'Together with her students, she carried out the hand-drawn decorative painting (kalem işi) and illumination restoration of the historic Hatay Kurşunlu Han Mosque.',
            ),
          ),
        ),
        baglantilar: [],
      },
      {
        baslik: 'Publications and Cultural Documentation',
        govde: root(
          p(
            text(
              'Süreyya Alper co-authored "Reflections of Hatay’s History in Ornaments with Art, History and Nature" published by the Governorship of Hatay, and contributed designs and miniatures to ten volumes prepared for the International Congress on the History of Medicine between 2002 and 2012:',
            ),
          ),
          ul(
            '2010 — Ottoman Fountains with Ornaments and Miniatures',
            '2009 — Architectural Depicted Ottoman Stones of the Aegean Region',
            '2008 — Seljuk & Ottoman Architectural Works and Ornaments in Konya',
            '2007 — Seljuk & Ottoman Architecture and Ornaments in Amasya',
            '2007 — Seljuk & Ottoman Architecture and Ornaments in Kayseri',
            '2005 — Stone Ornaments of Divriği Great Mosque and Hospital',
            '2002 — 38th International Congress on the History of Medicine: History of Medicine with Miniatures',
            '2002 — 38th International Congress on the History of Medicine: Medical Plants, Animals and Raw Materials from Manuscripts',
          ),
        ),
        baglantilar: [],
      },
      {
        baslik: 'National and International Exhibitions',
        govde: root(
          p(
            text(
              'Having participated in more than 70 national group exhibitions, her works are held in museums, public institutions and private collections, and have been exhibited internationally:',
            ),
          ),
          ul(
            '2019 — Consul Art 2019, Exposition des Oeuvres des Consulats de Marseille (Marseille, France)',
            '2016 — USA / DCA Exhibition (United States)',
            "2015 — Biennale Internazionale d'Arte Contemporanea di Firenze / Florence Biennale (Florence, Italy)",
          ),
        ),
        baglantilar: [{ etiket: 'Get in touch →', sayfa: 'iletisim' as const }],
      },
    ],
    kapanis: 'Art is a journey of discovering the beauties of life.',
    anasayfaOzet: root(
      p(
        text(
          'Her passion for illumination was born from a desire to keep this rare branch of traditional Turkish art alive. Every brushstroke and every piece of gold leaf is a contemporary expression of a centuries-old heritage.',
        ),
      ),
      p(
        text(
          'Drawing inspiration from classical motifs while blending contemporary aesthetics, she creates distinctive works that open a doorway into the refined world of tezhip.',
        ),
      ),
    ),
    anasayfaSoz: 'Carrying illumination into the future with contemporary renewals while honoring the classical canon.',
  },
  ar: {
    girisCumlesi:
      'فنانة تذهيب ومعلّمة تركية تكرّس مسيرتها للحفاظ على فنون التذهيب والمنمنمات التركية التقليدية ومزجها برؤية معاصرة رفيعة ونقلها إلى الأجيال القادمة.',
    kunye: [
      { etiket: 'الميلاد', deger: '1967، إسطنبول' },
      { etiket: 'التعليم', deger: 'جامعة الأناضول — العلاقات العامة والإعلان\nمرسم البروفيسور أ. سهيل أونفر (1992)' },
      { etiket: 'الإجازة', deger: '1995 — أولكر إركه وكولبون مسارا' },
      { etiket: 'الخامات والتقنية', deger: 'ورق الذهب وألوان الغواش · التذهيب والمنمنمات والنقش اليدوي' },
      {
        etiket: 'التدريس',
        deger: 'أماسيا (2008–2010)\nمركز التعليم الشعبي في هاتاي (2010–2017)\nأكاديمية ميم صنعت في إسطنبول (2011–حتى الآن)',
      },
      {
        etiket: 'المعارض',
        deger: 'أكثر من 70 معرضاً جماعياً محلياً\nبينالي فلورنسا (2015) · أمريكا/DCA (2016) · مرسيليا بفرنسا (2019)',
      },
    ],
    bolumler: [
      {
        baslik: 'بداية المسيرة الفنية والإجازة',
        govde: root(
          p(
            text(
              'وُلدت ثريا ألبير في إسطنبول عام 1967، وبدأت دراستها لفن التذهيب عام 1992 في مرسم البروفيسور أ. سهيل أونفر العريق للفنون الزخرفية التركية.',
            ),
          ),
          p(
            text(
              'نالت إجازتها الرسمية في التذهيب عام 1995 على يد الأستاذتين القديرتين أولكر إركه وكولبون مسارا وفق تقاليد الأستاذ والتلميذ الكلاسيكية.',
            ),
          ),
          block('seed-hoca-kartlari', { blockType: 'hocaKartlari' }),
        ),
        baglantilar: [],
      },
      {
        baslik: 'الأسلوب الفني والفلسفة الجمالية',
        govde: root(
          p(
            text(
              'تعتمد ثريا ألبير في أعمالها على الذهب الخالص وألوان الغواش، وتجمع بين الأصالة التاريخية والتجديد المعاصر المتزن.',
            ),
          ),
          block('seed-soz-uslup', {
            blockType: 'oneCikanSoz',
            metin: 'إبداع الأعمال بدقة متناهية وتجديد يناسب العصر دون المساس بجوهر الكلاسيكية، وحمل فن التذهيب إلى المستقبل.',
          }),
          p(
            text(
              'تُبرز أعمالها العناية الفائقة بالتفاصيل ليبقى فن التذهيب فناً حياً متجدداً يخاطب الذائقة المعاصرة.',
            ),
          ),
        ),
        baglantilar: [{ etiket: 'استعرض أعمالها ←', sayfa: 'eserler' as const }],
      },
      {
        baslik: 'التعليم الفني وصون التراث الثقافي',
        govde: root(
          p(
            text(
              'درّست التذهيب والمنمنمات في أماسيا (2008–2010) وفي مركز التعليم الشعبي التابع لولاية هاتاي (2010–2017)، وتواصل التدريس منذ عام 2011 في أكاديمية ميم صنعت بإسطنبول.',
            ),
          ),
          p(
            text(
              'ومن أبرز مشاريعها التطبيقية إنجاز أعمال التذهيب والنقوش الزخرفية لجامع كورشونلو هان التاريخي في هاتاي بمشاركة طلابها.',
            ),
          ),
        ),
        baglantilar: [],
      },
      {
        baslik: 'الإصدارات والتوثيق الثقافي',
        govde: root(
          p(
            text(
              'شاركت في تأليف كتاب حول انعكاس تاريخ هاتاي في الزخارف، كما أسهمت بتصاميمها ومنمنماتها في عشرة كتب أُعدّت للمؤتمر الدولي لتاريخ الطب بين عامي 2002 و2012:',
            ),
          ),
          ul(
            '2010 — السبيل والعيون العثمانية بزخارفها ومنمنماتها',
            '2009 — الأحجار العثمانية ذات التصاوير المعمارية في منطقة إيجة',
            '2008 — الآثار المعمارية السلجوقية والعثمانية وزخارفها في قونية',
            '2007 — العمارة السلجوقية والعثمانية وزخارفها في أماسيا وقيصري',
            '2005 — الزخارف الحجرية في جامع ودار شفاء ديفرغي الكبير',
            '2002 — معارض المؤتمر الدولي الثامن والثلاثين لتاريخ الطب بالمنمنمات والمخطوطات',
          ),
        ),
        baglantilar: [],
      },
      {
        baslik: 'المعارض المحلية والدولية',
        govde: root(
          p(
            text(
              'شاركت في أكثر من 70 معرضاً جماعياً داخل تركيا، وتُقتنى أعمالها في متاحف ومؤسسات ومجموعات خاصة، كما مثّلت فن التذهيب التركي في محافل دولية مرموقة:',
            ),
          ),
          ul(
            '2019 — معرض Consul Art 2019 في مرسيليا، فرنسا',
            '2016 — معرض DCA في الولايات المتحدة الأمريكية',
            '2015 — بينالي فلورنسا الدولي للفن المعاصر في فلورنسا، إيطاليا',
          ),
        ),
        baglantilar: [{ etiket: 'تواصل معنا ←', sayfa: 'iletisim' as const }],
      },
    ],
    kapanis: 'الفن رحلة لاكتشاف الجمال في الحياة.',
    anasayfaOzet: root(
      p(
        text(
          'وُلد شغفها بفن التذهيب من رغبتها الصادقة في إحياء هذا الفرع النفيس من الفنون التركية التقليدية؛ فكل لمسة ريشة وكل رقائق ذهب هي قراءة معاصرة لتراث يمتد عبر القرون.',
        ),
      ),
      p(
        text(
          'تستلهم أعمالها من الزخارف الكلاسيكية وتمزجها بالحس الجمالي المعاصر لتبدع لوحات فريدة تفتح نافذة على عالم التذهيب الرفيع.',
        ),
      ),
    ),
    anasayfaSoz: 'حمل فن التذهيب إلى المستقبل بتجديد يناسب العصر دون المساس بالأصالة الكلاسيكية.',
  },
}
