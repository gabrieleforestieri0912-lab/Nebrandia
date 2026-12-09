"use client";

import { useState } from "react";
import { Check, ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

const plans = [
  {
    name: "Free",
    price: "0",
    description: "Per definire il tuo brand e iniziare a pubblicare con costanza.",
    features: [
      "Brand kit completo",
      "Calendario editoriale",
      "3 richieste AI al giorno",
      "1 piattaforma collegata",
      "Report settimanale",
    ],
    planId: "free",
  },
  {
    name: "Pro",
    price: "9.99",
    description: "Per chi pubblica ogni settimana e vuole crescere con metodo.",
    features: [
      "Tutto il piano Free",
      "Richieste AI illimitate",
      "2 piattaforme collegate",
      "Studio AI: hook, caption e script",
      "Piano editoriale generato dall’AI",
      "Strategia aggiornata ogni settimana",
      "Export CSV",
    ],
    planId: "pro",
  },
  {
    name: "Business",
    price: "19.99",
    description: "Per freelance e piccoli team che gestiscono più profili.",
    features: [
      "Tutto il piano Pro",
      "Tutte le piattaforme",
      "Fino a 3 membri del team",
      "Analisi dei competitor",
      "Report personalizzati",
      "Onboarding dedicato",
    ],
    planId: "business",
  },
  {
    name: "Enterprise",
    price: "29.99",
    description: "Per agenzie che curano il brand di più persone.",
    features: [
      "Tutto il piano Business",
      "Membri del team illimitati",
      "Accesso API",
      "Account manager dedicato",
      "Formazione per il team",
      "Integrazioni su misura",
    ],
    planId: "enterprise",
  },
];

export default function PricingSection() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  async function handleCheckout(planId: string) {
    if (!user) {
      router.push("/register");
      return;
    }

    if (planId === "free") {
      router.push("/dashboard");
      return;
    }

    setLoading(planId);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId,
          userId: user.id,
          userEmail: user.email,
        }),
      });
      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Checkout error:", error);
    } finally {
      setLoading(null);
    }
  }

  return (
    <section id="pricing" className="nb-section scroll-mt-16">
      <div className="nb-container">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="nb-h2 lg:col-span-7">Prezzi semplici, senza vincoli.</h2>
          <p className="text-slate leading-relaxed lg:col-span-5">
            Parti gratis, passa a un piano a pagamento quando pubblichi con regolarità. Disdici quando vuoi dalle
            impostazioni. Tutti i prezzi sono mensili.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => {
            const featured = plan.planId === "pro";
            const isCurrent = user?.plan === plan.planId;
            return (
              <div
                key={plan.planId}
                className={`group relative flex flex-col p-7 lg:p-8 transition-colors duration-300 ${
                  featured ? "bg-ink text-mist" : "bg-paper hover:bg-[#FAFAFD]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold tracking-tight">{plan.name}</h3>
                  {featured && (
                    <span className="rounded-md bg-coral px-2 py-1 text-xs font-medium text-white">Il più scelto</span>
                  )}
                </div>
                <p className={`mt-2 min-h-[3rem] text-sm leading-relaxed ${featured ? "text-mist/65" : "text-slate"}`}>
                  {plan.description}
                </p>
                <p className="mt-7 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-bold tracking-[-0.04em]">
                    {plan.price.replace(".", ",")}€
                  </span>
                  <span className={`text-sm ${featured ? "text-mist/60" : "text-slate"}`}>/mese</span>
                </p>

                <button
                  onClick={() => handleCheckout(plan.planId)}
                  disabled={loading === plan.planId || isCurrent}
                  className={`nb-btn mt-7 w-full disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 ${
                    featured ? "nb-btn--primary" : "nb-btn--ghost"
                  }`}
                >
                  {loading === plan.planId ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Reindirizzamento…
                    </>
                  ) : isCurrent ? (
                    "Il tuo piano"
                  ) : plan.planId === "free" ? (
                    "Inizia gratis"
                  ) : (
                    <>
                      Passa a {plan.name}
                      <ArrowRight className="nb-btn__icon h-4 w-4" />
                    </>
                  )}
                </button>

                <ul className={`mt-8 space-y-3 border-t pt-7 ${featured ? "border-white/10" : "border-line"}`}>
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check size={16} className={`mt-0.5 shrink-0 ${featured ? "text-wisteria" : "text-coral"}`} />
                      <span className={featured ? "text-mist/85" : ""}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
