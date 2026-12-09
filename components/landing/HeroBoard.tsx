import { InstagramIcon, TiktokIcon, YoutubeIcon } from '@/lib/icons'

type Pillar = 'mestiere' | 'quinte' | 'opinioni'

const pillars: Record<Pillar, { label: string; swatch: string; chip: string }> = {
  mestiere: { label: 'Mestiere', swatch: 'bg-coral', chip: 'bg-coral/10 border-coral/25' },
  quinte: { label: 'Dietro le quinte', swatch: 'bg-wisteria', chip: 'bg-wisteria/25 border-wisteria/60' },
  opinioni: { label: 'Opinioni', swatch: 'bg-ink', chip: 'bg-ink/[0.06] border-ink/15' },
}

const platformIcon = {
  ig: InstagramIcon,
  tt: TiktokIcon,
  yt: YoutubeIcon,
}

type Post = { day: number; title: string; format: string; platform: keyof typeof platformIcon; pillar: Pillar; time: string }

const posts: Post[] = [
  { day: 0, title: '3 errori nei preventivi', format: 'Carosello', platform: 'ig', pillar: 'mestiere', time: '08:30' },
  { day: 1, title: 'Una giornata in studio', format: 'Reel', platform: 'ig', pillar: 'quinte', time: '18:00' },
  { day: 2, title: 'Perché ho detto no a un cliente', format: 'Video', platform: 'tt', pillar: 'opinioni', time: '13:00' },
  { day: 3, title: 'Il mio setup da 400€', format: 'Video lungo', platform: 'yt', pillar: 'mestiere', time: '17:00' },
  { day: 3, title: 'Domande dal box', format: 'Storia', platform: 'ig', pillar: 'quinte', time: '21:00' },
  { day: 4, title: 'Prezzi: la mia regola', format: 'Video', platform: 'tt', pillar: 'opinioni', time: '12:30' },
  { day: 5, title: 'Prima e dopo', format: 'Carosello', platform: 'ig', pillar: 'mestiere', time: '10:00' },
]

const days = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom']

export default function HeroBoard() {
  return (
    <div className="nb-panel relative overflow-hidden" role="img" aria-label="Esempio di settimana editoriale pianificata in Nebrandia">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight">Settimana 50</p>
          <p className="text-xs text-slate">7 contenuti programmati, 3 pilastri</p>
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
          {days.map((d, i) => (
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
                        key={p.title}
                        className={`nb-drop nb-chip rounded-lg border px-2 py-1.5 ${pillars[p.pillar].chip}`}
                        style={{ animationDelay: `${450 + order * 140}ms` }}
                      >
                        <div className="flex items-center justify-between gap-1 text-[10px] text-ink/60">
                          <span>{p.time}</span>
                          <Icon size={10} />
                        </div>
                        <p className="mt-0.5 text-[11.5px] font-medium leading-tight text-ink hyphens-auto break-words" lang="it">{p.title}</p>
                        <p className="mt-0.5 text-[10px] text-ink/55">{p.format}</p>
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
          {Object.values(pillars).map((p) => (
            <li key={p.label} className="inline-flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${p.swatch}`} />
              {p.label}
            </li>
          ))}
        </ul>
        <div className="flex items-end gap-3">
          <svg width="132" height="40" viewBox="0 0 132 40" aria-hidden="true">
            <path
              d="M2 34 L20 30 L38 32 L56 22 L74 25 L92 14 L110 16 L130 5"
              fill="none"
              stroke="var(--nb-coral)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="nb-draw"
              style={{ ['--len' as string]: 160, animationDelay: '1500ms' }}
            />
          </svg>
          <div className="text-right">
            <p className="font-display text-xl font-bold leading-none tracking-tight">+18%</p>
            <p className="text-[11px] text-slate">copertura, esempio</p>
          </div>
        </div>
      </div>
    </div>
  )
}
