import Footer from '@/components/Footer'

export default function PrivacyPage() {
  return (
    <>
    <main className="nb-page min-h-screen pt-32 pb-24">
      <article className="nb-container max-w-3xl">
        <h1 className="nb-h2">Privacy Policy</h1>
        <p className="mt-4 text-sm text-slate">Ultimo aggiornamento: 8 dicembre 2026</p>
        <div className="mt-12 space-y-10 border-t border-line pt-10">
          <section>
            <h2 className="nb-h3 mb-3">1. Introduzione</h2>
            <p className="text-slate leading-relaxed">
              La presente Privacy Policy descrive come Nebrandia raccoglie, utilizza e protegge i dati personali degli utenti. Utilizzando il nostro servizio, acconsenti alla raccolta e all&apos;utilizzo delle informazioni secondo quanto descritto in questo documento.
            </p>
          </section>

          <section>
            <h2 className="nb-h3 mb-3">2. Dati Raccolti</h2>
            <p className="text-slate leading-relaxed">
              Raccogliamo i seguenti dati: nome, indirizzo email, informazioni sui profili social (metriche pubbliche come follower, visualizzazioni, engagement), dati di utilizzo della piattaforma. Non raccogliamo password dei social media o dati privati non pubblici.
            </p>
          </section>

          <section>
            <h2 className="nb-h3 mb-3">3. Utilizzo dei Dati</h2>
            <p className="text-slate leading-relaxed">
              I dati raccolti vengono utilizzati per: fornire analisi e strategie personalizzate, migliorare il servizio, comunicazioni relative al servizio, assistenza clienti. I tuoi dati non vengono mai venduti a terze parti.
            </p>
          </section>

          <section>
            <h2 className="nb-h3 mb-3">4. Cookie</h2>
            <p className="text-slate leading-relaxed">
              Utilizziamo cookie tecnici per il funzionamento della piattaforma. Google Analytics viene caricato solo se accetti i cookie analitici dal banner; Vercel Analytics e Speed Insights non usano cookie. Il brand kit e il calendario editoriale sono salvati nel tuo browser (localStorage). Dettagli nella <a href="/cookie" className="text-ink underline underline-offset-4 decoration-coral">cookie policy</a>.
            </p>
          </section>

          <section>
            <h2 className="nb-h3 mb-3">5. Condivisione con Terze Parti</h2>
            <p className="text-slate leading-relaxed">
              Condividiamo i dati solo con servizi essenziali al funzionamento della piattaforma (stripe per pagamenti, provider di hosting). Ogni terza parte è vincolata da accordi di riservatezza.
            </p>
          </section>

          <section>
            <h2 className="nb-h3 mb-3">6. Sicurezza</h2>
            <p className="text-slate leading-relaxed">
              Adottiamo misure di sicurezza tecniche e organizzative per proteggere i tuoi dati: crittografia SSL/TLS, accesso autenticato, backup regolari, monitoraggio continuo.
            </p>
          </section>

          <section>
            <h2 className="nb-h3 mb-3">7. Diritti dell&apos;Utente</h2>
            <p className="text-slate leading-relaxed">
              Hai diritto a: accedere ai tuoi dati, richiederne la rettifica o cancellazione, limitare il trattamento, opporti al trattamento, richiedere la portabilità dei dati. Per esercitare questi diritti, contattaci.
            </p>
          </section>

          <section>
            <h2 className="nb-h3 mb-3">8. Contatti</h2>
            <p className="text-slate leading-relaxed">
              Per qualsiasi domanda sulla Privacy Policy, contattaci a: gabriele.forestieri0912@gmail.com
            </p>
          </section>
        </div>
      </article>
    </main>
    <Footer />
    </>
  )
}
