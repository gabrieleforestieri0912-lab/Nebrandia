import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import CookiePrefsButton from '@/components/CookiePrefsButton'

export const metadata: Metadata = {
  title: 'Cookie policy',
  description: 'Quali cookie e quali dati salvati nel browser usa Nebrandia, e come cambiare le tue preferenze.',
  alternates: { canonical: '/cookie' },
}

const rows = [
  { name: 'Cookie di sessione (auth)', kind: 'Tecnico', purpose: 'Ti mantiene connesso al tuo account.', duration: 'Fino al logout o 7 giorni' },
  { name: 'nb_cookie_consent', kind: 'Tecnico (localStorage)', purpose: 'Ricorda la tua scelta sui cookie analitici.', duration: 'Finché non lo cambi' },
  { name: 'nb_brandkit_*, nb_calendar_*', kind: 'Tecnico (localStorage)', purpose: 'Salva brand kit e calendario editoriale nel tuo browser.', duration: 'Finché non li cancelli' },
  { name: 'Google Analytics (_ga, _ga_*)', kind: 'Analitico, solo con consenso', purpose: 'Statistiche aggregate sull’uso del sito.', duration: 'Fino a 2 anni' },
  { name: 'Vercel Analytics e Speed Insights', kind: 'Senza cookie', purpose: 'Visite e prestazioni anonime delle pagine.', duration: 'Nessun cookie salvato' },
]

export default function CookiePage() {
  return (
    <>
      <main className="nb-page min-h-screen pt-32 pb-24">
        <article className="nb-container max-w-4xl">
          <h1 className="nb-h2">Cookie policy</h1>
          <p className="mt-4 text-sm text-slate">Ultimo aggiornamento: 8 dicembre 2026</p>
          <p className="mt-8 max-w-2xl leading-relaxed text-slate">
            Usiamo il minimo indispensabile. I cookie tecnici servono a farti accedere e a ricordare le tue scelte;
            Google Analytics viene caricato solo se lo accetti dal banner. Puoi cambiare idea quando vuoi.
          </p>

          <div className="mt-12 overflow-x-auto rounded-2xl border border-line bg-paper">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-slate">
                  <th scope="col" className="px-5 py-4 font-medium">Nome</th>
                  <th scope="col" className="px-5 py-4 font-medium">Tipo</th>
                  <th scope="col" className="px-5 py-4 font-medium">A cosa serve</th>
                  <th scope="col" className="px-5 py-4 font-medium">Durata</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name} className="border-b border-line last:border-0 transition-colors hover:bg-mist/60">
                    <td className="px-5 py-4 font-medium">{r.name}</td>
                    <td className="px-5 py-4 text-slate">{r.kind}</td>
                    <td className="px-5 py-4">{r.purpose}</td>
                    <td className="px-5 py-4 text-slate">{r.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <CookiePrefsButton className="nb-btn nb-btn--ink" />
            <p className="text-sm text-slate">Riapre il banner e ti fa scegliere di nuovo.</p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
