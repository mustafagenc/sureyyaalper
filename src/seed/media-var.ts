import { existsSync } from 'node:fs'
import path from 'node:path'

import { BlobNotFoundError, head } from '@vercel/blob'

export async function mediaDosyasiVar(
  doc: { filename?: string | null; prefix?: string | null },
  mediaDir: string,
): Promise<boolean> {
  if (!doc.filename) return false
  const token = process.env.BLOB_READ_WRITE_TOKEN
  if (!token) return existsSync(path.join(mediaDir, doc.filename))
  try {
    await head(path.posix.join(doc.prefix || '', doc.filename), { token })
    return true
  } catch (e) {
    if (e instanceof BlobNotFoundError) return false
    throw e
  }
}
