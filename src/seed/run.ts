import { getPayload } from 'payload'

import config from '@/payload.config'

import { seed, seedEserler } from './index'
import { uzakVeritabaniniReddet } from './uzak-koruma'

const ret = uzakVeritabaniniReddet()
if (ret) {
  console.error(ret)
  process.exit(1)
}

const payload = await getPayload({ config })
if (process.env.SEED_ONLY === 'eserler' || process.argv.includes('--eserler')) {
  const eserler = await seedEserler(payload)
  console.log(`eserler: ${eserler}`)
} else {
  const result = await seed(payload)
  console.log(`eserler: ${result.eserler}, dersler: ${result.dersler}, hocalar: ${result.hocalar}`)
}
await payload.destroy?.()
process.exit(0)
