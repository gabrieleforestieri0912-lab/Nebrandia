import Link from 'next/link'
import Logo from '@/components/brand/Logo'
import CookiePrefsButton from '@/components/CookiePrefsButton'
import { SITE } from '@/lib/site'

const columns = [
  {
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
    title: 'Risorse',
    links: [
      { href: '/help', label: 'Centro assistenza' },
      { href: '/changelog', label: 'Novità del prodotto' },
      { href: '/#metodo', label: 'Il metodo' },
      { href: '/contact', label: 'Contatti' },
    ],
  },
  {
    title: 'Azienda',
    links: [
      { href: '/about', label: 'Chi siamo' },
      { href: `mailto:${SITE.email}`, label: SITE.email },
    ],
  },
  {
    title: 'Legale',
    links: [
      { href: '/terms', label: 'Termini di servizio' },
      { href: '/privacy', label: 'Privacy policy' },
      { href: '/cookie', label: 'Cookie policy' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="nb-dark">
      <div className="nb-container py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist/60">
              {SITE.tagline}. Brand kit, calendario editoriale, studio AI e analytics per chi ci mette la faccia.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-sm font-medium text-mist">{col.title}</h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="nb-link text-sm text-mist/60 hover:text-mist break-all sm:break-normal">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                  {col.title === 'Legale' && (
                    <li>
                      <CookiePrefsButton className="nb-link text-sm text-mist/60 hover:text-mist" />
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-mist/45 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Nebrandia. Tutti i diritti riservati.</p>
          <p>Progettato e sviluppato in Italia.</p>
        </div>
      </div>
    </footer>
  )
}
