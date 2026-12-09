// Single source of truth for brand + site constants.
// The production URL can be overridden with NEXT_PUBLIC_APP_URL.

export const SITE = {
  name: 'Nebrandia',
  url: (process.env.NEXT_PUBLIC_APP_URL || 'https://nebrandia.vercel.app').replace(/\/$/, ''),
  email: 'hello@nebrandia.it',
  tagline: 'Il sistema operativo del tuo personal brand',
  description:
    "Nebrandia è la piattaforma per costruire il tuo personal brand: definisci posizionamento e tono di voce, pianifica i contenuti in un calendario editoriale, scrivi con l'AI e misura cosa funziona su Instagram, TikTok e YouTube.",
  shortDescription:
    'Brand kit, calendario editoriale, studio AI e analytics per creator, freelance e founder.',
  en: {
    tagline: 'The operating system for your personal brand',
    description:
      'Nebrandia is the platform for building your personal brand: define your positioning and tone of voice, plan content in an editorial calendar, write with AI and measure what works on Instagram, TikTok and YouTube.',
    shortDescription: 'Brand kit, editorial calendar, AI studio and analytics for creators, freelancers and founders.',
  },
  themeColor: '#0B1524',
  colors: {
    ink: '#0B1524',
    mist: '#EEF3F8',
    flame: '#FF5A1F',
    tide: '#0FA9C6',
  },
} as const

export const absoluteUrl = (path = '/') => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`
