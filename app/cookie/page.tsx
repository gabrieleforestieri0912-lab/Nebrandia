import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import CookiePrefsButton from '@/components/CookiePrefsButton'
import { getLang } from '@/lib/i18n/server'

const COPY = {
  it: {
    description: 'Quali cookie e quali dati salvati nel browser usa Nebrandia, e come cambiare le tue preferenze.',
    updated: 'Ultimo aggiornamento: 9 dicembre 2026',
    intro: 'Usiamo il minimo indispensabile. I cookie tecnici servono a farti accedere e a ricordare le tue scelte; Google Analytics viene caricato solo se lo accetti dal banner. Puoi cambiare idea quando vuoi.',
    cols: ['Nome', 'Tipo', 'A cosa serve', 'Durata'],
    reopen: 'Riapre il banner e ti fa scegliere di nuovo.',
    rows: [
      { name: 'token', kind: 'Tecnico', purpose: 'Ti mantiene connesso al tuo account.', duration: 'Fino al logout o 7 giorni' },
      { name: 'nb_lang, nb_lang_src', kind: 'Tecnico', purpose: 'Ricorda la lingua, scelta da dove ti colleghi o nelle impostazioni.', duration: '1 anno' },
      { name: 'nb_theme', kind: 'Tecnico (localStorage)', purpose: 'Ricorda il tema chiaro o scuro.', duration: 'Finché non lo cambi' },
      { name: 'nb_cookie_consent', kind: 'Tecnico (localStorage)', purpose: 'Ricorda la tua scelta sui cookie analitici.', duration: 'Finché non lo cambi' },
      { name: 'nb_brandkit_*, nb_calendar_*', kind: 'Tecnico (localStorage)', purpose: 'Salva brand kit e calendario editoriale nel tuo browser.', duration: 'Finché non li cancelli' },
      { name: 'Google Analytics (_ga, _ga_*)', kind: 'Analitico, solo con consenso', purpose: 'Statistiche aggregate sull’uso del sito.', duration: 'Fino a 2 anni' },
      { name: 'Vercel Analytics e Speed Insights', kind: 'Senza cookie', purpose: 'Visite e prestazioni anonime delle pagine.', duration: 'Nessun cookie salvato' },
    ],
  },
  en: {
    description: 'Which cookies and browser storage Nebrandia uses, and how to change your preferences.',
    updated: 'Last updated: 9 December 2026',
    intro: 'We use the bare minimum. Technical cookies sign you in and remember your choices; Google Analytics only loads if you accept it in the banner. You can change your mind at any time.',
    cols: ['Name', 'Type', 'Purpose', 'Duration'],
    reopen: 'Reopens the banner so you can choose again.',
    rows: [
      { name: 'token', kind: 'Technical', purpose: 'Keeps you signed in to your account.', duration: 'Until logout or 7 days' },
      { name: 'nb_lang, nb_lang_src', kind: 'Technical', purpose: 'Remembers your language, picked from where you connect or in settings.', duration: '1 year' },
      { name: 'nb_theme', kind: 'Technical (localStorage)', purpose: 'Remembers the light or dark theme.', duration: 'Until you change it' },
      { name: 'nb_cookie_consent', kind: 'Technical (localStorage)', purpose: 'Remembers your choice about analytics cookies.', duration: 'Until you change it' },
      { name: 'nb_brandkit_*, nb_calendar_*', kind: 'Technical (localStorage)', purpose: 'Stores your brand kit and editorial calendar in your browser.', duration: 'Until you delete them' },
      { name: 'Google Analytics (_ga, _ga_*)', kind: 'Analytics, consent only', purpose: 'Aggregate statistics on how the site is used.', duration: 'Up to 2 years' },
      { name: 'Vercel Analytics and Speed Insights', kind: 'Cookieless', purpose: 'Anonymous page visits and performance.', duration: 'No cookie stored' },
    ],
  },
}

export async function generateMetadata(): Promise<Metadata> {
  const c = COPY[await getLang()]
  return { title: 'Cookie policy', description: c.description, alternates: { canonical: '/cookie' } }
}

export default async function CookiePage() {
  const c = COPY[await getLang()]
  return (
    <>
      <main className="nb-page min-h-screen pt-32 pb-24">
        <article className="nb-container max-w-4xl">
          <h1 className="nb-h2">Cookie policy</h1>
          <p className="mt-4 text-sm text-slate">{c.updated}</p>
          <p className="mt-8 max-w-2xl leading-relaxed text-slate">
            {c.intro}
          </p>

          <div className="mt-12 overflow-x-auto rounded-2xl border border-line bg-paper">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-slate">
                  {c.cols.map((col) => (
                    <th key={col} scope="col" className="px-5 py-4 font-medium">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r) => (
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
            <p className="text-sm text-slate">{c.reopen}</p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
