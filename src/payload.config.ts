import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { appendFileSync } from 'fs'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { tr } from '@payloadcms/translations/languages/tr'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'

import { Dersler } from './collections/Dersler'
import { EserTurleri } from './collections/EserTurleri'
import { Eserler } from './collections/Eserler'
import { Hocalar } from './collections/Hocalar'
import { Media } from './collections/Media'
import { Teknikler } from './collections/Teknikler'
import { Users } from './collections/Users'
import { Anasayfa } from './globals/Anasayfa'
import { Hayati } from './globals/Hayati'
import { Iletisim } from './globals/Iletisim'
import { SiteAyarlari } from './globals/SiteAyarlari'
import { UiMetinleri } from './globals/UiMetinleri'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const sorguLog = process.env.SORGU_LOG
const logger = sorguLog
  ? {
      logQuery: (query: string) => {
        try {
          appendFileSync(sorguLog, query.replace(/\s+/g, ' ') + '\n')
        } catch {
          // ignore
        }
      },
    }
  : false

const dbHost = (() => {
  try {
    return new URL(process.env.DATABASE_URL || '').hostname.replace(/^\[|\]$/g, '')
  } catch {
    return ''
  }
})()
const yerelDb = ['localhost', '127.0.0.1', '::1'].includes(dbHost)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Teknikler, EserTurleri, Eserler, Dersler, Hocalar],
  globals: [SiteAyarlari, UiMetinleri, Anasayfa, Hayati, Iletisim],
  localization: {
    locales: [
      { code: 'tr', label: 'Türkçe' },
      { code: 'en', label: 'English' },
      { code: 'ar', label: 'العربية', rtl: true },
    ],
    defaultLocale: 'tr',
    fallback: true,
  },
  i18n: {
    supportedLanguages: { tr },
    fallbackLanguage: 'tr',
  },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL,
    },
    push: yerelDb,
    migrationDir: path.resolve(dirname, 'migrations'),
    logger,
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: !!process.env.BLOB_READ_WRITE_TOKEN,
      alwaysInsertFields: true,
      collections: { media: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
