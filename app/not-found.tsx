import Link from 'next/link'
import Image from 'next/image'
import { getLang } from '@/lib/i18n/server'

const COPY = {
  it: { title: 'Pagina non trovata', body: 'La pagina che cerchi non esiste o è stata spostata.', cta: 'Torna alla home' },
  en: { title: 'Page not found', body: 'The page you’re looking for doesn’t exist or has moved.', cta: 'Back to home' },
}

export default async function NotFound() {
  const c = COPY[await getLang()]
  return (
    <div className="nb-page min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="relative mx-auto mb-6 h-28 w-28">
          <Image src="/nebrandia-mark.webp" alt="" fill sizes="112px" className="object-contain rotate-[-18deg]" />
        </div>
        <p className="font-display text-7xl font-bold tracking-tight text-flame">404</p>
        <h1 className="nb-h3 mt-3">{c.title}</h1>
        <p className="mt-3 text-slate">{c.body}</p>
        <Link href="/" className="nb-btn nb-btn--primary mt-8">
          {c.cta}
        </Link>
      </div>
    </div>
  )
}
