import type { MetadataRoute } from 'next'
import { SITE_METADATA } from '@/lib/site-data'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Dra. Meiriélen Lopes - Odontologia & Harmonização',
    short_name: 'Dra. Meiriélen',
    description: SITE_METADATA.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0A09',
    theme_color: '#0B0A09',
    icons: [
      {
        src: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  }
}
