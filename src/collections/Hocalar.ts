import type { CollectionConfig } from 'payload'

import { adminWrite, adminRead } from '@/lib/access'
import { revalidateHooks } from '@/lib/cache/revalidate'

export const Hocalar: CollectionConfig = {
  slug: 'hocalar',
  labels: { singular: 'Hoca / Kurum', plural: 'Hocalar ve İcazet' },
  admin: { useAsTitle: 'ad', defaultColumns: ['ad', 'alan', 'sira'] },
  access: { ...adminRead, ...adminWrite },
  defaultSort: 'sira',
  hooks: { afterChange: [revalidateHooks('hocalar').afterChange], afterDelete: [revalidateHooks('hocalar').afterDelete] },
  fields: [
    { name: 'ad', label: 'Ad / Kurum', type: 'text', required: true, localized: true },
    {
      name: 'alan',
      label: 'Alan / İcazet',
      type: 'text',
      required: true,
      localized: true,
      admin: { description: 'Örn. Tezhip · İcazet (1995)' },
    },
    {
      name: 'aciklama',
      label: 'Kısa açıklama',
      type: 'textarea',
      required: true,
      localized: true,
    },
    {
      name: 'sayfaAciklama',
      label: 'Hayatı sayfası açıklaması',
      type: 'textarea',
      localized: true,
      admin: { description: 'Hayatı sayfasındaki karta yazılır; boşsa kısa açıklama kullanılır.' },
    },
    { name: 'sira', label: 'Sıra', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
