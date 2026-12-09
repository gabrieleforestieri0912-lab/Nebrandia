import { InstagramIcon, TiktokIcon, YoutubeIcon } from '@/lib/icons'
import type { Lang } from '@/lib/i18n/config'

type Pillar = 'mestiere' | 'quinte' | 'opinioni'

const pillarStyle: Record<Pillar, { swatch: string; chip: string }> = {
  mestiere: { swatch: 'bg-flame', chip: 'bg-flame/10 border-flame/30' },
  quinte: { swatch: 'bg-tide', chip: 'bg-tide/15 border-tide/45' },
  opinioni: { swatch: 'bg-cobalt', chip: 'bg-cobalt/10 border-cobalt/30' },
}

const pillarLabel: Record<Lang, Record<Pillar, string>> = {
  it: { mestiere: 'Mestiere', quinte: 'Dietro le quinte', opinioni: 'Opinioni' },
  en: { mestiere: 'Craft', quinte: 'Behind the scenes', opinioni: 'Opinions' },
}

const platformIcon = {
  ig: InstagramIcon,
  tt: TiktokIcon,
  yt: YoutubeIcon,
}

type Post = { day: number; title: { it: string; en: string }; format: { it: string; en: string }; platform: keyof typeof platformIcon; pillar: Pillar; time: string }

const posts: Post[] = [
  { day: 0, title: { it: '3 errori nei preventivi', en: '3 quoting mistakes' }, format: { it: 'Carosello', en: 'Carousel' }, platform: 'ig', pillar: 'mestiere', time: '08:30' },
  { day: 1, title: { it: 'Una giornata in studio', en: 'A day in the studio' }, format: { it: 'Reel', en: 'Reel' }, platform: 'ig', pillar: 'quinte', time: '18:00' },
  { day: 2, title: { it: 'Perché ho detto no a un cliente', en: 'Why I turned a client down' }, format: { it: 'Video', en: 'Video' }, platform: 'tt', pillar: 'opinioni', time: '13:00' },
  { day: 3, title: { it: 'Il mio setup da 400€', en: 'My €400 setup' }, format: { it: 'Video lungo', en: 'Long video' }, platform: 'yt', pillar: 'mestiere', time: '17:00' },
  { day: 3, title: { it: 'Domande dal box', en: 'Your questions' }, format: { it: 'Storia', en: 'Story' }, platform: 'ig', pillar: 'quinte', time: '21:00' },
  { day: 4, title: { it: 'Prezzi: la mia regola', en: 'Pricing: my one rule' }, format: { it: 'Video', en: 'Video' }, platform: 'tt', pillar: 'opinioni', time: '12:30' },
  { day: 5, title: { it: 'Prima e dopo', en: 'Before and after' }, format: { it: 'Carosello', en: 'Carousel' }, platform: 'ig', pillar: 'mestiere', time: '10:00' },
]

const COPY = {
  it: { days: ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'], aria: 'Esempio di settimana editoriale pianificata in Nebrandia', week: 'Settimana 50', meta: '7 contenuti programmati, 3 pilastri', reach: 'copertura, esempio' },
  en: { days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], aria: 'Example of an editorial week planned in Nebrandia', week: 'Week 50', meta: '7 posts scheduled, 3 pillars', reach: 'reach, example' },
}

export default function HeroBoard({ lang }: { lang: Lang }) {
  const c = COPY[lang]
  return (
    <div className="nb-panel relative overflow-hidden" role="img" aria-label={c.aria}>
      {/* Header */}
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight">{c.week}</p>
          <p className="text-xs text-slate">{c.meta}</p>
        </div>
        <div className="flex -space-x-1.5">
          {(['ig', 'tt', 'yt'] as const).map((p) => {
            const Icon = platformIcon[p]
            return (
              <span key={p} className="grid h-8 w-8 place-items-center rounded-full border-2 border-paper bg-mist text-ink">
                <Icon size={14} />
              </span>
            )
          })}
        </div>
      </div>

      {/* Week grid */}
      <div className="overflow-x-auto">
        <div className="grid min-w-[560px] grid-cols-7 gap-px bg-line">
          {c.days.map((d, i) => (
            <div key={d} className={`bg-paper px-2 pt-2.5 pb-3 min-h-[188px] ${i >= 5 ? 'bg-mist/60' : ''}`}>
              <p className="mb-2 text-[11px] font-medium text-slate">
                {d} <span className="text-ink/40">{8 + i}</span>
              </p>
              <div className="space-y-1.5">
                {posts
                  .filter((p) => p.day === i)
                  .map((p) => {
                    const Icon = platformIcon[p.platform]
                    const order = posts.indexOf(p)
                    return (
                      <div
                        key={p.title.it}
                        className={`nb-drop nb-chip rounded-lg border px-2 py-1.5 ${pillarStyle[p.pillar].chip}`}
                        style={{ animationDelay: `${450 + order * 140}ms` }}
                      >
                        <div className="flex items-center justify-between gap-1 text-[10px] text-ink/60">
                          <span>{p.time}</span>
                          <Icon size={10} />
                        </div>
                        <p className="mt-0.5 text-[11.5px] font-medium leading-tight text-ink hyphens-auto break-words" lang={lang}>{p.title[lang]}</p>
                        <p className="mt-0.5 text-[10px] text-ink/55">{p.format[lang]}</p>
                      </div>
                    )
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer: pillars + reach line */}
      <div className="grid gap-4 border-t border-line px-5 py-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate">
          {(Object.keys(pillarStyle) as Pillar[]).map((p) => (
            <li key={p} className="inline-flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${pillarStyle[p].swatch}`} />
              {pillarLabel[lang][p]}
            </li>
          ))}
        </ul>
        <div className="flex items-end gap-3">
          <svg width="132" height="40" viewBox="0 0 132 40" aria-hidden="true">
            <path
              d="M2 34 L20 30 L38 32 L56 22 L74 25 L92 14 L110 16 L130 5"
              fill="none"
              stroke="var(--nb-flame)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="nb-draw"
              style={{ ['--len' as string]: 160, animationDelay: '1500ms' }}
            />
          </svg>
          <div className="text-right">
            <p className="font-display text-xl font-bold leading-none tracking-tight">+18%</p>
            <p className="text-[11px] text-slate">{c.reach}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
