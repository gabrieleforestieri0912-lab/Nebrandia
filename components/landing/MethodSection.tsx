import { getLang } from '@/lib/i18n/server'

const COPY = {
  it: {
    title: 'Un metodo, quattro passaggi.',
    lede: 'Un personal brand non nasce da un post virale ma da una promessa ripetuta con costanza. Nebrandia ti accompagna dalla promessa alla costanza.',
    in: 'in',
    steps: [
      { title: 'Definisci', where: 'Brand kit', body: 'Rispondi a poche domande su chi aiuti, cosa sai fare e come parli. Nebrandia ne ricava posizionamento, tono di voce e 3–5 pilastri di contenuto.' },
      { title: 'Pianifica', where: 'Calendario', body: 'Trascina idee e bozze nel calendario editoriale. Ogni contenuto ha un pilastro, un formato e una piattaforma, così vedi subito se la settimana è sbilanciata.' },
      { title: 'Scrivi', where: 'Studio AI', body: 'Lo studio AI scrive hook, caption e script partendo dal tuo brand kit, non da un prompt vuoto. Tu correggi, lui impara il tuo modo di dire le cose.' },
      { title: 'Misura', where: 'Analytics e strategia', body: 'Collega Instagram, TikTok e YouTube. Vedi quali pilastri portano follower e quali solo like, e ricevi una strategia aggiornata ogni settimana.' },
    ],
  },
  en: {
    title: 'One method, four steps.',
    lede: 'A personal brand doesn’t come from one viral post. It comes from a promise kept again and again. Nebrandia takes you from the promise to the habit.',
    in: 'in',
    steps: [
      { title: 'Define', where: 'Brand kit', body: 'Answer a few questions about who you help, what you’re good at and how you talk. Nebrandia turns them into positioning, tone of voice and 3–5 content pillars.' },
      { title: 'Plan', where: 'Calendar', body: 'Drag ideas and drafts into the editorial calendar. Every post has a pillar, a format and a platform, so you spot an unbalanced week right away.' },
      { title: 'Write', where: 'AI studio', body: 'The AI studio writes hooks, captions and scripts from your brand kit, not from a blank prompt. You edit, it learns how you say things.' },
      { title: 'Measure', where: 'Analytics and strategy', body: 'Connect Instagram, TikTok and YouTube. See which pillars bring followers and which only bring likes, and get a refreshed strategy every week.' },
    ],
  },
}

export default async function MethodSection() {
  const c = COPY[await getLang()]
  return (
    <section id="metodo" className="nb-section scroll-mt-16">
      <div className="nb-container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="nb-h2">{c.title}</h2>
            <p className="mt-5 max-w-sm text-slate leading-relaxed">{c.lede}</p>
          </div>
        </div>

        <ol className="lg:col-span-8 border-t border-line">
          {c.steps.map((s, i) => (
            <li
              key={s.title}
              className="group grid gap-x-8 gap-y-2 border-b border-line py-8 sm:grid-cols-[5rem_1fr] transition-colors"
            >
              <span
                aria-hidden="true"
                className={`font-display text-5xl font-bold leading-none tracking-tight text-ink/15 transition-colors duration-300 ${
                  i % 2 === 0 ? 'group-hover:text-flame' : 'group-hover:text-tide'
                }`}
              >
                {i + 1}
              </span>
              <div>
                <h3 className="nb-h3 flex flex-wrap items-baseline gap-x-3">
                  {s.title}
                  <span className="text-sm font-normal font-sans tracking-normal text-slate">
                    {c.in} {s.where}
                  </span>
                </h3>
                <p className="mt-2 max-w-xl text-slate leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
