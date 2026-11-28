import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

/** Vercel Blob mağaza adresi: kanonik /media/* isteklerini kendi alan adımızdan sunmak için. */
function blobHedefi(): string | null {
  const m = /^vercel_blob_rw_([a-z0-9]+)_/i.exec(process.env.BLOB_READ_WRITE_TOKEN ?? '')
  return m ? `https://${m[1].toLowerCase()}.public.blob.vercel-storage.com` : null
}

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      { pathname: '/media/**' },
      { pathname: '/logo.png' },
      { pathname: '/logo-dark.png' },
      { pathname: '/hero-pattern.png' },
    ],
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
    formats: ['image/avif', 'image/webp'],
  },
  async rewrites() {
    const hedef = blobHedefi()
    return {
      afterFiles: hedef ? [{ source: '/media/:dosya*', destination: `${hedef}/:dosya*` }] : [],
    }
  },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:locale(en|ar)/index.html', destination: '/:locale', permanent: true },
      { source: '/hakkinda', destination: '/hayati', permanent: true },
      { source: '/en/about', destination: '/en/biography', permanent: true },
      {
        source: '/:sayfa(eserler|hayati|iletisim).html',
        destination: '/:sayfa',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
