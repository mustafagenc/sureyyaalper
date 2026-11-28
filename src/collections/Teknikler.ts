import type { CollectionConfig } from 'payload'

import { revalidateHooks } from '@/lib/cache/revalidate'
import { adminWrite, adminRead } from '@/lib/access'

export const Teknikler: CollectionConfig = {
  slug: 'teknikler',
  labels: { singular: 'Sanat Dalı / Teknik', plural: 'Sanat Dalları ve Teknikler' },
  admin: { useAsTitle: 'ad', defaultColumns: ['ad', 'sira'] },
  access: { ...adminRead, ...adminWrite },
  hooks: {
    afterChange: [revalidateHooks('teknikler').afterChange],
    afterDelete: [revalidateHooks('teknikler').afterDelete],
  },
  fields: [
    { name: 'ad', label: 'Ad', type: 'text', required: true, localized: true },
    { name: 'sira', label: 'Sıra', type: 'number', defaultValue: 0 },
  ],
}
