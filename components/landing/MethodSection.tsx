const steps = [
  {
    title: 'Definisci',
    body: 'Rispondi a poche domande su chi aiuti, cosa sai fare e come parli. Nebrandia ne ricava posizionamento, tono di voce e 3–5 pilastri di contenuto.',
    where: 'Brand kit',
  },
  {
    title: 'Pianifica',
    body: 'Trascina idee e bozze nel calendario editoriale. Ogni contenuto ha un pilastro, un formato e una piattaforma, così vedi subito se la settimana è sbilanciata.',
    where: 'Calendario',
  },
  {
    title: 'Scrivi',
    body: 'Lo studio AI scrive hook, caption e script partendo dal tuo brand kit, non da un prompt vuoto. Tu correggi, lui impara il tuo modo di dire le cose.',
    where: 'Studio AI',
  },
  {
    title: 'Misura',
    body: 'Collega Instagram, TikTok e YouTube. Vedi quali pilastri portano follower e quali solo like, e ricevi una strategia aggiornata ogni settimana.',
    where: 'Analytics e strategia',
  },
]

export default function MethodSection() {
  return (
    <section id="metodo" className="nb-section scroll-mt-16">
      <div className="nb-container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="nb-h2">Un metodo, quattro passaggi.</h2>
            <p className="mt-5 max-w-sm text-slate leading-relaxed">
              Un personal brand non nasce da un post virale ma da una promessa ripetuta con costanza. Nebrandia ti
              accompagna dalla promessa alla costanza.
            </p>
          </div>
        </div>

        <ol className="lg:col-span-8 border-t border-line">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="group grid gap-x-8 gap-y-2 border-b border-line py-8 sm:grid-cols-[5rem_1fr] transition-colors"
            >
              <span
                aria-hidden="true"
                className="font-display text-5xl font-bold leading-none tracking-tight text-ink/15 transition-colors duration-300 group-hover:text-coral"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="nb-h3 flex flex-wrap items-baseline gap-x-3">
                  {s.title}
                  <span className="text-sm font-normal font-sans tracking-normal text-slate">in {s.where}</span>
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
