import 'dotenv/config'
import os from 'node:os'
import path from 'node:path'

const testUrl = process.env.DATABASE_URL_TEST
if (!testUrl) {
  throw new Error('DATABASE_URL_TEST ayarlı değil; testler yalnızca ayrı bir test veritabanında çalışır.')
}
const dbName = decodeURIComponent(new URL(testUrl).pathname.replace(/^\//, ''))
if (!dbName.endsWith('_test')) {
  throw new Error(`DATABASE_URL_TEST veritabanı adı "_test" ile bitmeli (şu an: "${dbName}").`)
}
process.env.DATABASE_URL = testUrl

delete process.env.BLOB_READ_WRITE_TOKEN

process.env.MEDIA_DIR ||= path.join(os.tmpdir(), 'sureyyaalper-test-media')
