import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: SITE.shortDescription,
    start_url: '/dashboard',
    display: 'standalone',
    background_color: SITE.colors.mist,
    theme_color: SITE.colors.ink,
    lang: 'it',
    icons: [{ src: '/nebrandia.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
  }
}
