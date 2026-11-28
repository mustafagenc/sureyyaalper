import type { CollectionConfig } from 'payload'

import { revalidateHooks } from '@/lib/cache/revalidate'
import { adminWrite, adminRead } from '@/lib/access'

export const Dersler: CollectionConfig = {
  slug: 'dersler',
  labels: { singular: 'Ders / Eğitim', plural: 'Dersler ve Eğitimler' },
  admin: { useAsTitle: 'baslik', defaultColumns: ['baslik', 'kurum', 'aktif', 'bitis', 'sira'] },
  access: { ...adminRead, ...adminWrite },
  hooks: { afterChange: [revalidateHooks('dersler').afterChange], afterDelete: [revalidateHooks('dersler').afterDelete] },
  fields: [
    { name: 'kurum', label: 'Kurum', type: 'text', required: true, localized: true },
    { name: 'baslik', label: 'Başlık', type: 'text', required: true, localized: true },
    { name: 'altBaslik', label: 'Alt başlık', type: 'text', localized: true },
    { name: 'aciklama', label: 'Açıklama', type: 'textarea', localized: true },
    { name: 'gun', label: 'Gün / Dönem', type: 'text', required: true, localized: true },
    { name: 'saat', label: 'Saat', type: 'text' },
    { name: 'yer', label: 'Yer', type: 'text', localized: true },
    { name: 'kontenjan', label: 'Kontenjan', type: 'text', localized: true },
    { name: 'afis', label: 'Afiş', type: 'upload', relationTo: 'media' },
    {
      name: 'aktif',
      label: 'Aktif (Yayında)',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description: 'İşareti kaldırılırsa bu ders sitede gösterilmez.',
      },
    },
    {
      name: 'bitis',
      label: 'Bitiş tarihi (isteğe bağlı)',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly' },
        description: 'Girilirse bu tarihten sonra ders ana sayfadan kendiliğinden kalkar.',
      },
    },
    { name: 'sira', label: 'Sıra', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
