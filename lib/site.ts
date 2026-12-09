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
  themeColor: '#17142B',
  colors: {
    ink: '#17142B',
    mist: '#F1F1F6',
    coral: '#E4405F',
    wisteria: '#B9AEF2',
  },
} as const

export const absoluteUrl = (path = '/') => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`
