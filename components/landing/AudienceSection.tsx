import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { InstagramIcon, TiktokIcon, YoutubeIcon } from '@/lib/icons'

const audiences = [
  {
    who: 'Creator',
    need: 'Pubblichi già, ma senza un filo conduttore.',
    gets: 'Pilastri chiari e un calendario che ti dice cosa manca.',
  },
  {
    who: 'Freelance e consulenti',
    need: 'I clienti arrivano dal passaparola, e vorresti arrivassero anche dai social.',
    gets: 'Un posizionamento netto e contenuti che mostrano come lavori.',
  },
  {
    who: 'Founder',
    need: 'La tua faccia vende il prodotto meglio di qualsiasi pubblicità.',
    gets: 'Due ore a settimana per una presenza costante, con bozze già pronte.',
  },
  {
    who: 'Coach e formatori',
    need: 'Hai molto da insegnare e poco tempo per trasformarlo in contenuti.',
    gets: 'Lezioni spezzate in caroselli, video brevi e script per YouTube.',
  },
]

export default function AudienceSection() {
  return (
    <section className="nb-section">
      <div className="nb-container">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="nb-h2 lg:col-span-7">Pensato per chi ci mette la faccia.</h2>
          <div className="lg:col-span-5 flex items-center gap-4 text-slate lg:justify-end">
            <span className="text-sm">Funziona con</span>
            <span className="flex items-center gap-3 text-ink">
              <InstagramIcon size={20} />
              <TiktokIcon size={20} />
              <YoutubeIcon size={20} />
            </span>
          </div>
        </div>

        <ul className="mt-12 border-t border-line">
          {audiences.map((a) => (
            <li key={a.who}>
              <Link
                href="/register"
                className="nb-row group grid gap-2 border-b border-line py-7 md:grid-cols-12 md:gap-8 rounded-sm"
              >
                <span className="font-display text-2xl font-semibold tracking-tight md:col-span-3">{a.who}</span>
                <span className="text-slate md:col-span-4">{a.need}</span>
                <span className="md:col-span-4">{a.gets}</span>
                <ArrowRight className="nb-row__arrow hidden md:block md:col-span-1 md:justify-self-end" size={22} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
