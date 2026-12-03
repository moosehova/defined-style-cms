import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Defined Style Admin Portal',
    short_name: 'DSF Admin',
    description: 'Content Management System for Defined Style Fitness Zambia',
    start_url: '/admin',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#fef7ff',
    theme_color: '#0037b0',
    scope: '/',
    categories: ['productivity', 'business'],
    icons: [
      {
        src: '/logo.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/logo.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    screenshots: [],
  }
}
