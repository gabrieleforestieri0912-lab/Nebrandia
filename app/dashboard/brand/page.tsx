'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Check, Copy, Plus, Trash2, CalendarDays } from 'lucide-react'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import {
  BrandKit,
  PILLAR_COLORS,
  TONE_AXES,
  brandKitCompletion,
  buildBios,
  emptyBrandKit,
  positioningSentence,
  uid,
  useLocalStore,
} from '@/lib/brand-store'

const field =
  'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[0.95rem] text-white placeholder:text-white/30 outline-none transition-colors hover:border-white/20 focus:border-[#B9AEF2] focus:bg-white/[0.06]'

function Section({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-7">
      <h2 className="font-display text-xl font-semibold tracking-tight text-white">{title}</h2>
      <p className="mt-1 text-sm text-white/50">{hint}</p>
      <div className="mt-6 space-y-4">{children}</div>
    </section>
  )
}

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm text-white/70">
      {children}
    </label>
  )
}

export default function BrandKitPage() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const [kit, setKit, ready] = useLocalStore<BrandKit>('brandkit', user?.id, emptyBrandKit)
  const [copied, setCopied] = useState<string | null>(null)

  const update = <K extends keyof BrandKit>(k: K, v: BrandKit[K]) =>
    setKit((prev) => ({ ...prev, [k]: v, updatedAt: new Date().toISOString() }))

  const sentence = positioningSentence(kit)
  const bios = useMemo(() => buildBios(kit), [kit])
  const completion = brandKitCompletion(kit)

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(id)
      setTimeout(() => setCopied(null), 1600)
    } catch {
      showToast('Copia non riuscita: seleziona il testo e copialo a mano.', 'error')
    }
  }

  const addPillar = () => {
    if (kit.pillars.length >= 5) return
    update('pillars', [
      ...kit.pillars,
      { id: uid(), name: '', description: '', color: PILLAR_COLORS[kit.pillars.length % PILLAR_COLORS.length] },
    ])
  }

  if (!ready) {
    return (
      <ProtectedRoute>
        <div className="h-96 animate-pulse rounded-2xl bg-white/[0.03]" />
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="space-y-8">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Brand kit</h1>
            <p className="mt-2 max-w-xl text-white/55">
              Chi sei, per chi e come parli. Lo studio AI e il calendario usano queste risposte. Le modifiche si salvano
              da sole.
            </p>
          </div>
          <div className="min-w-[200px]">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-white/60">Completezza</span>
              <span className="font-display text-lg font-bold text-white">{completion}%</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#E4405F] transition-[width] duration-500"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
          <div className="space-y-6">
            <Section title="Chi sei" hint="Come vuoi essere presentato in una riga.">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="bk-name">Nome pubblico</Label>
                  <input id="bk-name" className={field} value={kit.name} onChange={(e) => update('name', e.target.value)} placeholder="Giulia Rossi" />
                </div>
                <div>
                  <Label htmlFor="bk-role">Ruolo</Label>
                  <input id="bk-role" className={field} value={kit.role} onChange={(e) => update('role', e.target.value)} placeholder="Illustratrice freelance" />
                </div>
              </div>
            </Section>

            <Section title="Posizionamento" hint="Quattro risposte brevi. Sotto vedi la frase che ne esce.">
              <div>
                <Label htmlFor="bk-aud">Chi aiuti?</Label>
                <input id="bk-aud" className={field} value={kit.audience} onChange={(e) => update('audience', e.target.value)} placeholder="i freelance creativi" />
              </div>
              <div>
                <Label htmlFor="bk-out">A ottenere cosa?</Label>
                <input id="bk-out" className={field} value={kit.outcome} onChange={(e) => update('outcome', e.target.value)} placeholder="farsi pagare il giusto" />
              </div>
              <div>
                <Label htmlFor="bk-met">Grazie a cosa? (il tuo metodo o la tua esperienza)</Label>
                <input id="bk-met" className={field} value={kit.method} onChange={(e) => update('method', e.target.value)} placeholder="dieci anni di preventivi e trattative" />
              </div>
              <div>
                <Label htmlFor="bk-pro">Senza quale problema?</Label>
                <input id="bk-pro" className={field} value={kit.problem} onChange={(e) => update('problem', e.target.value)} placeholder="sembrare venditori" />
              </div>
              <blockquote className="rounded-xl border-l-2 border-[#E4405F] bg-white/[0.03] px-5 py-4 font-display text-lg leading-snug text-white">
                {sentence || <span className="text-white/35">La tua frase di posizionamento apparirà qui.</span>}
              </blockquote>
            </Section>

            <Section title="Tono di voce" hint="Sposta i cursori verso il modo in cui parli davvero.">
              {TONE_AXES.map((axis) => (
                <div key={axis.id}>
                  <div className="mb-2 flex justify-between text-sm text-white/60">
                    <span>{axis.left}</span>
                    <span>{axis.right}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={kit.tone[axis.id]}
                    aria-label={`${axis.left} o ${axis.right}`}
                    onChange={(e) => update('tone', { ...kit.tone, [axis.id]: Number(e.target.value) })}
                    className="w-full accent-[#B9AEF2] cursor-pointer"
                  />
                </div>
              ))}
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                <div>
                  <Label htmlFor="bk-words">Parole ed espressioni che usi</Label>
                  <textarea id="bk-words" rows={3} className={field} value={kit.words} onChange={(e) => update('words', e.target.value)} placeholder="onesto, su misura, ti spiego perché" />
                </div>
                <div>
                  <Label htmlFor="bk-avoid">Parole da evitare</Label>
                  <textarea id="bk-avoid" rows={3} className={field} value={kit.avoid} onChange={(e) => update('avoid', e.target.value)} placeholder="guru, hack, segreto" />
                </div>
              </div>
            </Section>

            <Section title="Pilastri di contenuto" hint="Da tre a cinque temi su cui torni sempre. Li ritrovi nel calendario.">
              <ul className="space-y-3">
                {kit.pillars.map((p, i) => (
                  <li key={p.id} className="group grid grid-cols-[auto_1fr_auto] items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                    <button
                      type="button"
                      aria-label="Cambia colore"
                      onClick={() => {
                        const next = PILLAR_COLORS[(PILLAR_COLORS.indexOf(p.color) + 1) % PILLAR_COLORS.length]
                        update('pillars', kit.pillars.map((x) => (x.id === p.id ? { ...x, color: next } : x)))
                      }}
                      className="mt-2.5 h-5 w-5 rounded-full ring-2 ring-white/10 transition-transform hover:scale-125"
                      style={{ background: p.color }}
                    />
                    <div className="grid gap-2 sm:grid-cols-[200px_1fr]">
                      <input
                        aria-label={`Nome pilastro ${i + 1}`}
                        className={field + ' py-2'}
                        value={p.name}
                        placeholder="Nome"
                        onChange={(e) => update('pillars', kit.pillars.map((x) => (x.id === p.id ? { ...x, name: e.target.value } : x)))}
                      />
                      <input
                        aria-label={`Descrizione pilastro ${i + 1}`}
                        className={field + ' py-2'}
                        value={p.description}
                        placeholder="Di cosa parli in questo pilastro"
                        onChange={(e) => update('pillars', kit.pillars.map((x) => (x.id === p.id ? { ...x, description: e.target.value } : x)))}
                      />
                    </div>
                    <button
                      type="button"
                      aria-label={`Elimina pilastro ${p.name || i + 1}`}
                      onClick={() => update('pillars', kit.pillars.filter((x) => x.id !== p.id))}
                      className="mt-1.5 grid h-9 w-9 place-items-center rounded-lg text-white/40 transition-colors hover:bg-[#E4405F]/15 hover:text-[#E4405F]"
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
              {kit.pillars.length < 5 && (
                <button
                  type="button"
                  onClick={addPillar}
                  className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/20 px-4 py-2.5 text-sm text-white/70 transition-colors hover:border-[#B9AEF2] hover:text-white"
                >
                  <Plus size={16} /> Aggiungi pilastro
                </button>
              )}
            </Section>
          </div>

          <aside className="space-y-6 xl:sticky xl:top-24 xl:self-start">
            <section className="rounded-2xl bg-[#F1F1F6] p-6 text-[#17142B]">
              <h2 className="font-display text-xl font-bold tracking-tight">Bio pronte</h2>
              <p className="mt-1 text-sm text-[#5F5B76]">Generate dal tuo brand kit. Copiale e adattale.</p>
              <ul className="mt-5 space-y-4">
                {(Object.keys(bios) as (keyof typeof bios)[]).map((k) => (
                  <li key={k} className="rounded-xl border border-[#DEDCE8] bg-white p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium capitalize">{k === 'tiktok' ? 'TikTok' : k === 'youtube' ? 'YouTube' : k === 'linkedin' ? 'LinkedIn' : 'Instagram'}</span>
                      <button
                        type="button"
                        onClick={() => copy(k, bios[k])}
                        disabled={!bios[k]}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-[#5F5B76] transition-colors hover:bg-[#17142B] hover:text-white disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[#5F5B76]"
                      >
                        {copied === k ? <Check size={13} /> : <Copy size={13} />}
                        {copied === k ? 'Copiata' : 'Copia'}
                      </button>
                    </div>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed">
                      {bios[k] || <span className="text-[#5F5B76]">Compila il posizionamento per vedere la bio.</span>}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <Link
              href="/dashboard/calendar"
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all hover:-translate-y-0.5 hover:border-[#B9AEF2]/50"
            >
              <span>
                <span className="block font-display text-lg font-semibold text-white">Pianifica la settimana</span>
                <span className="text-sm text-white/50">Usa i tuoi pilastri nel calendario</span>
              </span>
              <CalendarDays className="text-white/50 transition-colors group-hover:text-[#B9AEF2]" />
            </Link>
          </aside>
        </div>
      </div>
    </ProtectedRoute>
  )
}
