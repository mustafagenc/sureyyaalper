import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Süreyya Alper — Geleneksel Türk Sanatları | Müzehhibe',
    short_name: 'Süreyya Alper',
    description: 'Müzehhiplik sanatının inceliklerini modern yorumlarla buluşturan usta sanatçı',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#420B20',
    theme_color: '#420B20',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
