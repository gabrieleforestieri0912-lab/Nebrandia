import Footer from '@/components/Footer'

export default function TermsPage() {
  return (
    <>
    <main className="nb-page min-h-screen pt-32 pb-24">
      <article className="nb-container max-w-3xl">
        <h1 className="nb-h2">Termini di Servizio</h1>
        <p className="mt-4 text-sm text-slate">Ultimo aggiornamento: 8 dicembre 2026</p>
        <div className="mt-12 space-y-10 border-t border-line pt-10">
          <section>
            <h2 className="nb-h3 mb-3">1. Accettazione dei Termini</h2>
            <p className="text-slate leading-relaxed">
              Utilizzando Nebrandia, accetti i presenti Termini di Servizio. Se non accetti questi termini, non utilizzare il servizio. Nebrandia si riserva il diritto di modificare questi termini in qualsiasi momento.
            </p>
          </section>

          <section>
            <h2 className="nb-h3 mb-3">2. Descrizione del Servizio</h2>
            <p className="text-slate leading-relaxed">
              Nebrandia è una piattaforma AI che fornisce analisi e strategie per social media. Il servizio include: analisi delle metriche, generazione di contenuti, strategie di crescita, e strumenti di ottimizzazione.
            </p>
          </section>

          <section>
            <h2 className="nb-h3 mb-3">3. Obblighi dell&apos;Utente</h2>
            <p className="text-slate leading-relaxed">
              L&apos;utente si impegna a: fornire informazioni accurate, mantenere la riservatezza delle credenziali, utilizzare il servizio in conformità con le leggi vigenti, non violare i diritti di terze parti.
            </p>
          </section>

          <section>
            <h2 className="nb-h3 mb-3">4. Account e Sicurezza</h2>
            <p className="text-slate leading-relaxed">
              L&apos;utente è responsabile della sicurezza del proprio account. Nebrandia non sarà responsabile per perdite o danni derivanti da accessi non autorizzati dovuti a negligenza dell&apos;utente.
            </p>
          </section>

          <section>
            <h2 className="nb-h3 mb-3">5. Limitazione di Responsabilità</h2>
            <p className="text-slate leading-relaxed">
              Nebrandia fornisce il servizio &quot;così com&apos;è&quot;. Non garantiamo che il servizio sia ininterrotto o privo di errori. La responsabilità di Nebrandia è limitata all&apos;importo pagato per il servizio.
            </p>
          </section>

          <section>
            <h2 className="nb-h3 mb-3">6. Risoluzione</h2>
            <p className="text-slate leading-relaxed">
              Nebrandia si riserva il diritto di sospendere o terminare l&apos;account di un utente in caso di violazione dei presenti termini. L&apos;utente può terminare l&apos;account in qualsiasi momento.
            </p>
          </section>

          <section>
            <h2 className="nb-h3 mb-3">7. Contatti</h2>
            <p className="text-slate leading-relaxed">
              Per domande sui Termini di Servizio, contattaci a: gabriele.forestieri0912@gmail.com
            </p>
          </section>
        </div>
      </article>
    </main>
    <Footer />
    </>
  )
}
