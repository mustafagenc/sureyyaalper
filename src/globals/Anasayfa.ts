import type { Field, GlobalConfig } from 'payload'

import { revalidateHooks } from '@/lib/cache/revalidate'
import { adminWrite, adminRead } from '@/lib/access'

const t = (name: string, label: string, type: 'text' | 'textarea' = 'text'): Field =>
  type === 'text'
    ? { name, label, type: 'text', localized: true }
    : { name, label, type: 'textarea', localized: true }

export const Anasayfa: GlobalConfig = {
  slug: 'anasayfa',
  label: 'Ana sayfa',
  access: { read: adminRead.read, update: adminWrite.update },
  hooks: { afterChange: [revalidateHooks('anasayfa').afterChange] },
  fields: [
    t('heroEyebrow', 'Hero unvan satırı'),
    t('heroBaslik', 'Hero başlık'),
    t('heroAciklama', 'Hero açıklama', 'textarea'),
    t('heroBirincilButon', 'Hero birincil buton (Eserler)'),
    t('heroIkincilButon', 'Hero ikincil buton (İletişim)'),
    t('eserlerEyebrow', 'Eserler üst yazı'),
    t('eserlerBaslik', 'Eserler başlık'),
    t('eserlerAciklama', 'Eserler açıklama', 'textarea'),
    {
      name: 'dersleriGoster',
      label: 'Ana sayfada Dersler bölümünü göster',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Kapatılırsa ana sayfadaki Atölye ve Dersler bölümü tamamen gizlenir.',
      },
    },
    {
      name: 'metaAciklama',
      label: 'Arama motoru açıklaması',
      type: 'textarea',
      localized: true,
      admin: {
        description: 'Google sonuçlarında ve paylaşım kartlarında ana sayfanın altında görünen 1–2 cümle (150–160 karakter).',
      },
    },
  ],
}
