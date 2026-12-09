import Link from 'next/link'
import Logo from '@/components/brand/Logo'
import CookiePrefsButton from '@/components/CookiePrefsButton'
import { SITE } from '@/lib/site'
import { getLang } from '@/lib/i18n/server'

const COLUMNS = {
  it: [
    {
      id: 'product',
      title: 'Prodotto',
      links: [
        { href: '/features/brand-kit', label: 'Brand kit' },
        { href: '/features/calendario-editoriale', label: 'Calendario editoriale' },
        { href: '/features/content-generator', label: 'Studio AI' },
        { href: '/features/analisi-dettagliata', label: 'Analytics' },
        { href: '/integrazioni', label: 'Integrazioni' },
        { href: '/pricing', label: 'Prezzi' },
      ],
    },
    {
      id: 'resources',
      title: 'Risorse',
      links: [
        { href: '/help', label: 'Centro assistenza' },
        { href: '/changelog', label: 'Novità del prodotto' },
        { href: '/#metodo', label: 'Il metodo' },
        { href: '/contact', label: 'Contatti' },
      ],
    },
    {
      id: 'company',
      title: 'Azienda',
      links: [
        { href: '/about', label: 'Chi siamo' },
        { href: `mailto:${SITE.email}`, label: SITE.email },
      ],
    },
    {
      id: 'legal',
      title: 'Legale',
      links: [
        { href: '/terms', label: 'Termini di servizio' },
        { href: '/privacy', label: 'Privacy policy' },
        { href: '/cookie', label: 'Cookie policy' },
      ],
    },
  ],
  en: [
    {
      id: 'product',
      title: 'Product',
      links: [
        { href: '/features/brand-kit', label: 'Brand kit' },
        { href: '/features/calendario-editoriale', label: 'Editorial calendar' },
        { href: '/features/content-generator', label: 'AI studio' },
        { href: '/features/analisi-dettagliata', label: 'Analytics' },
        { href: '/integrazioni', label: 'Integrations' },
        { href: '/pricing', label: 'Pricing' },
      ],
    },
    {
      id: 'resources',
      title: 'Resources',
      links: [
        { href: '/help', label: 'Help center' },
        { href: '/changelog', label: 'Product updates' },
        { href: '/#metodo', label: 'The method' },
        { href: '/contact', label: 'Contact' },
      ],
    },
    {
      id: 'company',
      title: 'Company',
      links: [
        { href: '/about', label: 'About' },
        { href: `mailto:${SITE.email}`, label: SITE.email },
      ],
    },
    {
      id: 'legal',
      title: 'Legal',
      links: [
        { href: '/terms', label: 'Terms of service' },
        { href: '/privacy', label: 'Privacy policy' },
        { href: '/cookie', label: 'Cookie policy' },
      ],
    },
  ],
}

const COPY = {
  it: { blurb: 'Brand kit, calendario editoriale, studio AI e analytics per chi ci mette la faccia.', rights: 'Tutti i diritti riservati.', made: 'Progettato e sviluppato in Italia.' },
  en: { blurb: 'Brand kit, editorial calendar, AI studio and analytics for people who show their face.', rights: 'All rights reserved.', made: 'Designed and built in Italy.' },
}

export default async function Footer() {
  const lang = await getLang()
  const c = COPY[lang]
  const columns = COLUMNS[lang]
  return (
    <footer className="nb-dark">
      <div className="nb-container py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-snow/60">
              {lang === 'en' ? SITE.en.tagline : SITE.tagline}. {c.blurb}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {columns.map((col) => (
              <div key={col.id}>
                <h2 className="text-sm font-medium text-snow">{col.title}</h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="nb-link text-sm text-snow/60 hover:text-snow break-all sm:break-normal">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                  {col.id === 'legal' && (
                    <li>
                      <CookiePrefsButton className="nb-link text-sm text-snow/60 hover:text-snow" />
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-snow/45 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Nebrandia. {c.rights}</p>
          <p>{c.made}</p>
        </div>
      </div>
    </footer>
  )
}
