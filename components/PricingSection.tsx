"use client";

import { useState } from "react";
import { Check, ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import type { Lang } from "@/lib/i18n/config";

type Plan = { name: string; price: string; description: string; features: string[]; planId: string }

const PLANS: Record<Lang, Plan[]> = {
  it: [
    { name: "Free", price: "0", planId: "free", description: "Per definire il tuo brand e iniziare a pubblicare con costanza.", features: ["Brand kit completo", "Calendario editoriale", "3 richieste AI al giorno", "1 piattaforma collegata", "Report settimanale"] },
    { name: "Pro", price: "9.99", planId: "pro", description: "Per chi pubblica ogni settimana e vuole crescere con metodo.", features: ["Tutto il piano Free", "Richieste AI illimitate", "2 piattaforme collegate", "Studio AI: hook, caption e script", "Piano editoriale generato dall’AI", "Strategia aggiornata ogni settimana", "Export CSV"] },
    { name: "Business", price: "19.99", planId: "business", description: "Per freelance e piccoli team che gestiscono più profili.", features: ["Tutto il piano Pro", "Tutte le piattaforme", "Fino a 3 membri del team", "Analisi dei competitor", "Report personalizzati", "Onboarding dedicato"] },
    { name: "Enterprise", price: "29.99", planId: "enterprise", description: "Per agenzie che curano il brand di più persone.", features: ["Tutto il piano Business", "Membri del team illimitati", "Accesso API", "Account manager dedicato", "Formazione per il team", "Integrazioni su misura"] },
  ],
  en: [
    { name: "Free", price: "0", planId: "free", description: "To define your brand and start posting consistently.", features: ["Full brand kit", "Editorial calendar", "3 AI requests a day", "1 connected platform", "Weekly report"] },
    { name: "Pro", price: "9.99", planId: "pro", description: "For people who post every week and want to grow with a method.", features: ["Everything in Free", "Unlimited AI requests", "2 connected platforms", "AI studio: hooks, captions and scripts", "AI-generated editorial plan", "Strategy refreshed every week", "CSV export"] },
    { name: "Business", price: "19.99", planId: "business", description: "For freelancers and small teams managing several profiles.", features: ["Everything in Pro", "All platforms", "Up to 3 team members", "Competitor analysis", "Custom reports", "Dedicated onboarding"] },
    { name: "Enterprise", price: "29.99", planId: "enterprise", description: "For agencies running several people’s brands.", features: ["Everything in Business", "Unlimited team members", "API access", "Dedicated account manager", "Team training", "Custom integrations"] },
  ],
};

const COPY = {
  it: { title: "Prezzi semplici, senza vincoli.", lede: "Parti gratis, passa a un piano a pagamento quando pubblichi con regolarità. Disdici quando vuoi dalle impostazioni. Tutti i prezzi sono mensili.", popular: "Il più scelto", month: "/mese", redirecting: "Reindirizzamento…", current: "Il tuo piano", start: "Inizia gratis", upgrade: "Passa a" },
  en: { title: "Simple pricing, no lock-in.", lede: "Start free and upgrade once you post regularly. Cancel anytime from settings. All prices are monthly.", popular: "Most popular", month: "/month", redirecting: "Redirecting…", current: "Your plan", start: "Start free", upgrade: "Upgrade to" },
};

export default function PricingSection() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const { language } = useLanguage();
  const plans = PLANS[language];
  const c = COPY[language];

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
          <h2 className="nb-h2 lg:col-span-7">{c.title}</h2>
          <p className="text-slate leading-relaxed lg:col-span-5">
            {c.lede}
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
                  featured ? "bg-night text-snow" : "bg-paper hover:bg-mist"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold tracking-tight">{plan.name}</h3>
                  {featured && (
                    <span className="rounded-md bg-flame px-2 py-1 text-xs font-medium text-white">{c.popular}</span>
                  )}
                </div>
                <p className={`mt-2 min-h-[3rem] text-sm leading-relaxed ${featured ? "text-snow/65" : "text-slate"}`}>
                  {plan.description}
                </p>
                <p className="mt-7 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-bold tracking-[-0.04em]">
                    {language === "it" ? `${plan.price.replace(".", ",")}€` : `€${plan.price}`}
                  </span>
                  <span className={`text-sm ${featured ? "text-snow/60" : "text-slate"}`}>{c.month}</span>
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
                      {c.redirecting}
                    </>
                  ) : isCurrent ? (
                    c.current
                  ) : plan.planId === "free" ? (
                    c.start
                  ) : (
                    <>
                      {c.upgrade} {plan.name}
                      <ArrowRight className="nb-btn__icon h-4 w-4" />
                    </>
                  )}
                </button>

                <ul className={`mt-8 space-y-3 border-t pt-7 ${featured ? "border-white/10" : "border-line"}`}>
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check size={16} className={`mt-0.5 shrink-0 ${featured ? "text-tide" : "text-flame"}`} />
                      <span className={featured ? "text-snow/85" : ""}>{feature}</span>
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
