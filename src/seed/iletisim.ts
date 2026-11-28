import { METIN_KEYS, type MetinKey } from '@/globals/Iletisim'

import { h2, p, root, text } from './lexical'

type S = { tr: string; en: string; ar: string }

export const METINLER: Record<MetinKey, S> = {
  iletisimNeIcin: {
    tr: 'Ne için yazabilirsiniz?',
    en: 'What can you write about?',
    ar: 'فيمَ يمكنكم التواصل؟',
  },
  iletisimNot: {
    tr: 'Mesajlarınız doğrudan Süreyya Alper’e ulaşır ve en kısa sürede yanıtlanır.',
    en: 'Your messages reach Süreyya Alper directly and are answered as soon as possible.',
    ar: 'تصل رسائلكم مباشرةً إلى ثريا ألبير ويُردّ عليها في أقرب وقت.',
  },
  iletisimEposta: {
    tr: 'E-posta',
    en: 'E-mail',
    ar: 'البريد الإلكتروني',
  },
  iletisimTelefon: {
    tr: 'Telefon',
    en: 'Phone',
    ar: 'الهاتف',
  },
  formBaslik: {
    tr: 'Mesaj Gönderin',
    en: 'Send a Message',
    ar: 'أرسلوا رسالة',
  },
  formAciklama: {
    tr: 'Telefon dışındaki tüm alanların doldurulması zorunludur.',
    en: 'All fields are required except the phone number.',
    ar: 'جميع الحقول مطلوبة عدا رقم الهاتف.',
  },
  formAd: {
    tr: 'Adınız Soyadınız',
    en: 'Full Name',
    ar: 'الاسم الكامل',
  },
  formEposta: {
    tr: 'E-posta Adresiniz',
    en: 'E-mail Address',
    ar: 'البريد الإلكتروني',
  },
  formKonu: {
    tr: 'Konu',
    en: 'Subject',
    ar: 'الموضوع',
  },
  formKonuSec: {
    tr: 'Konu seçin…',
    en: 'Choose a subject…',
    ar: 'اختر الموضوع…',
  },
  formTelefon: {
    tr: 'Telefon',
    en: 'Phone',
    ar: 'الهاتف',
  },
  formIstegeBagli: {
    tr: '(isteğe bağlı)',
    en: '(optional)',
    ar: '(اختياري)',
  },
  formMesaj: {
    tr: 'Mesajınız',
    en: 'Your Message',
    ar: 'رسالتكم',
  },
  formAdHata: {
    tr: 'Lütfen adınızı ve soyadınızı yazın.',
    en: 'Please enter your name.',
    ar: 'يرجى كتابة الاسم.',
  },
  formEpostaHata: {
    tr: 'Lütfen geçerli bir e-posta adresi yazın.',
    en: 'Please enter a valid e-mail address.',
    ar: 'يرجى كتابة بريد إلكتروني صحيح.',
  },
  formKonuHata: {
    tr: 'Lütfen bir konu seçin.',
    en: 'Please choose a subject.',
    ar: 'يرجى اختيار الموضوع.',
  },
  formMesajHata: {
    tr: 'Lütfen mesajınızı yazın.',
    en: 'Please write your message.',
    ar: 'يرجى كتابة الرسالة.',
  },
  formOnayHata: {
    tr: 'Göndermek için aydınlatma metnini onaylayın.',
    en: 'Please accept the privacy notice to send.',
    ar: 'يرجى الموافقة على إشعار الخصوصية للإرسال.',
  },
  formSayac: {
    tr: '{n} / {max}',
    en: '{n} / {max}',
    ar: '{n} / {max}',
  },
  formOnay: {
    tr: 'Bilgilerimin yalnızca bu mesaja yanıt vermek amacıyla işleneceğini okudum ve kabul ediyorum.',
    en: 'I have read and accept that my details will be processed solely to respond to this message.',
    ar: 'قرأتُ وأوافق على معالجة بياناتي للردّ على هذه الرسالة فقط.',
  },
  formAydinlatma: {
    tr: 'Aydınlatma metni',
    en: 'Privacy notice',
    ar: 'إشعار الخصوصية',
  },
  formGonder: {
    tr: 'Mesaj Gönder',
    en: 'Send Message',
    ar: 'إرسال الرسالة',
  },
  formGonderiliyor: {
    tr: 'Gönderiliyor…',
    en: 'Sending…',
    ar: 'جارٍ الإرسال…',
  },
  formBasariBaslik: {
    tr: 'Mesajınız Başarıyla Gönderildi',
    en: 'Your Message Has Been Sent',
    ar: 'تم إرسال رسالتكم بنجاح',
  },
  formBasariMetin: {
    tr: 'Teşekkür ederiz, {ad}. En kısa sürede {eposta} adresinize dönüş yapılacaktır.',
    en: 'Thank you, {ad}. We will get back to you at {eposta} as soon as possible.',
    ar: 'شكراً لكم يا {ad}. سيتم الردّ عليكم عبر {eposta} في أقرب وقت.',
  },
  formYeniMesaj: {
    tr: 'Yeni mesaj yaz',
    en: 'Write a new message',
    ar: 'كتابة رسالة جديدة',
  },
  formHata: {
    tr: 'Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.',
    en: 'An error occurred while sending your message. Please try again.',
    ar: 'حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.',
  },
  formKullanilamaz: {
    tr: 'İletişim formu şu an geçici olarak kapalıdır. Doğrudan e-posta veya telefon ile ulaşabilirsiniz.',
    en: 'The contact form is temporarily unavailable. You may reach out directly via e-mail or phone.',
    ar: 'نموذج الاتصال غير متاح حالياً. يمكنكم التواصل مباشرة عبر البريد الإلكتروني أو الهاتف.',
  },
  eserHakkinda: {
    tr: '"{eser}" adlı eser hakkında bilgi almak istiyorum.',
    en: 'I would like to inquire about the work "{eser}".',
    ar: 'أودّ الاستفسار عن العمل «{eser}».',
  },
  aydinlatmaBaslik: {
    tr: 'KVKK Aydınlatma Metni',
    en: 'Privacy Notice',
    ar: 'إشعار الخصوصية وحماية البيانات',
  },
  iletisimeDon: {
    tr: '← İletişim sayfasına dön',
    en: '← Back to contact page',
    ar: 'العودة إلى صفحة الاتصال →',
  },
}

const AYDINLATMA = {
  tr: root(
    h2('Veri Sorumlusu ve Amaç'),
    p(
      text(
        '6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında iletişim formu aracılığıyla paylaştığınız ad, e-posta adresi, telefon numarası (isteğe bağlı) ve mesaj içeriğiniz; yalnızca iletinize yanıt vermek ve talebinizi değerlendirmek amacıyla işlenir.',
      ),
    ),
    h2('Saklama ve Aktarım'),
    p(
      text(
        'İletişim formundan gönderilen mesajlar veritabanında saklanmaz; güvenli e-posta altyapısı (Resend) üzerinden doğrudan Süreyya Alper’in iletişim e-posta adresine iletilir ve üçüncü kişilerle ticari amaçla paylaşılmaz.',
      ),
    ),
    h2('Haklarınız'),
    p(
      text(
        'KVKK’nın 11. maddesi uyarınca kişisel verilerinizle ilgili bilgi talep etme, düzeltilmesini veya silinmesini isteme haklarınızı iletişim sayfasındaki kanallar üzerinden dilediğiniz zaman kullanabilirsiniz.',
      ),
    ),
  ),
  en: root(
    h2('Purpose of Processing'),
    p(
      text(
        'In accordance with the Turkish Personal Data Protection Law (KVKK No. 6698), the name, e-mail address, optional phone number and message you submit via the contact form are processed solely to respond to your inquiry.',
      ),
    ),
    h2('Storage & Transfer'),
    p(
      text(
        'Messages submitted through the contact form are not stored in the website database; they are delivered directly via e-mail infrastructure (Resend) to Süreyya Alper and are never shared for commercial purposes.',
      ),
    ),
    h2('Your Rights'),
    p(
      text(
        'You may request access to, correction of, or deletion of your personal data at any time through the contact channels listed on the contact page.',
      ),
    ),
  ),
  ar: root(
    h2('الغرض من معالجة البيانات'),
    p(
      text(
        'وفقاً لقانون حماية البيانات الشخصية رقم 6698 (KVKK)، تتم معالجة الاسم والبريد الإلكتروني ورقم الهاتف الاختياري ومحتوى الرسالة المرسلة عبر نموذج الاتصال حصرياً للردّ على استفساركم.',
      ),
    ),
    h2('الحفظ والنقل'),
    p(
      text(
        'لا يتم تخزين رسائل نموذج الاتصال في قاعدة بيانات الموقع؛ بل تُرسل مباشرة عبر البريد الإلكتروني إلى ثريا ألبير ولا تُشارك مع أطراف ثالثة لأغراض تجارية.',
      ),
    ),
    h2('حقوقكم'),
    p(
      text(
        'يمكنكم المطالبة بالاطلاع على بياناتكم الشخصية أو تصحيحها أو حذفها في أي وقت عبر قنوات التواصل الموضحة في صفحة الاتصال.',
      ),
    ),
  ),
}

const metinler = (l: keyof S) => Object.fromEntries(METIN_KEYS.map((k) => [k, METINLER[k][l]]))

export const SEED_ILETISIM = {
  tr: {
    aciklama:
      'Tezhip ve minyatür eserleri, özel tasarım çalışmaları, dersler veya sergi davetleri için iletişime geçebilirsiniz.',
    maddeler: [
      {
        baslik: 'Eser ve Özel Tasarım Talebi',
        metin: 'Koleksiyondaki eserler veya size özel hazırlanacak tezhip ve minyatür levhaları hakkında bilgi.',
      },
      {
        baslik: 'Tezhip ve Minyatür Eğitimleri',
        metin: 'Atölye çalışmaları, geleneksel usta-çırak dersleri ve akademi programları hakkında sorular.',
      },
      {
        baslik: 'Sergi, Söyleşi ve Projeler',
        metin: 'Ulusal ve uluslararası sergi davetleri, kültürel miras projeleri ve akademik işbirlikleri.',
      },
    ],
    konular: [
      { ad: 'Eser ve özel tasarım talebi', anahtar: 'eser' },
      { ad: 'Tezhip ve minyatür dersleri', anahtar: 'ders' },
      { ad: 'Sergi, söyleşi ve projeler', anahtar: 'sergi' },
      { ad: 'Diğer', anahtar: 'diger' },
    ],
    aydinlatmaMetni: AYDINLATMA.tr,
    metinler: metinler('tr'),
  },
  en: {
    aciklama:
      'Get in touch regarding tezhip and miniature works, bespoke commissions, classes or exhibition invitations.',
    maddeler: [
      {
        baslik: 'Works & Bespoke Commissions',
        metin: 'Inquiries about exhibited works or custom illumination and miniature pieces.',
      },
      {
        baslik: 'Tezhip & Miniature Classes',
        metin: 'Information on academy courses, workshops and traditional illumination training.',
      },
      {
        baslik: 'Exhibitions, Talks & Projects',
        metin: 'Invitations for national and international exhibitions, lectures and cultural heritage projects.',
      },
    ],
    konular: [
      { ad: 'Works & commissions', anahtar: 'eser' },
      { ad: 'Classes & workshops', anahtar: 'ders' },
      { ad: 'Exhibitions & projects', anahtar: 'sergi' },
      { ad: 'Other', anahtar: 'diger' },
    ],
    aydinlatmaMetni: AYDINLATMA.en,
    metinler: metinler('en'),
  },
  ar: {
    aciklama:
      'يمكنكم التواصل للاستفسار عن أعمال التذهيب والمنمنمات أو الطلبات الخاصة أو الدروس أو دعوات المعارض.',
    maddeler: [
      {
        baslik: 'الأعمال والطلبات الخاصة',
        metin: 'معلومات حول الأعمال المعروضة أو اللوحات المُنفَّذة خصيصاً لكم.',
      },
      {
        baslik: 'دروس التذهيب والمنمنمات',
        metin: 'استفسارات حول الورش الفنية وبرامج الأكاديمية والتدريب الكلاسيكي.',
      },
      {
        baslik: 'المعارض والمشاريع الثقافية',
        metin: 'دعوات المعارض المحلية والدولية والندوات ومشاريع التراث الثقافي.',
      },
    ],
    konular: [
      { ad: 'الأعمال والطلبات الخاصة', anahtar: 'eser' },
      { ad: 'الدروس والورش', anahtar: 'ders' },
      { ad: 'المعارض والمشاريع', anahtar: 'sergi' },
      { ad: 'أخرى', anahtar: 'diger' },
    ],
    aydinlatmaMetni: AYDINLATMA.ar,
    metinler: metinler('ar'),
  },
}
