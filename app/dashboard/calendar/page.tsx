'use client'

import { useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Lightbulb, Plus, Trash2, X } from 'lucide-react'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useAuth } from '@/context/AuthContext'
import {
  BrandKit,
  PLATFORMS,
  Platform,
  PlannedPost,
  STATUSES,
  emptyBrandKit,
  uid,
  useLocalStore,
} from '@/lib/brand-store'

const MONTHS = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre']
const WEEKDAYS = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom']

const statusStyle: Record<PlannedPost['status'], string> = {
  idea: 'border-dashed border-white/25 text-white/70',
  bozza: 'border-white/15 text-white/85',
  programmato: 'border-[#B9AEF2]/60 text-white',
  pubblicato: 'border-transparent bg-white/[0.08] text-white/60 line-through decoration-white/30',
}

const pad = (n: number) => String(n).padStart(2, '0')
const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

const field =
  'w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 outline-none transition-colors hover:border-white/20 focus:border-[#B9AEF2]'

function newPost(date: string | null): PlannedPost {
  return { id: uid(), title: '', date, time: '18:00', platform: 'instagram', format: 'Carosello', pillarId: null, status: date ? 'bozza' : 'idea', notes: '' }
}

export default function CalendarPage() {
  const { user } = useAuth()
  const [posts, setPosts, ready] = useLocalStore<PlannedPost[]>('calendar', user?.id, [])
  const [kit] = useLocalStore<BrandKit>('brandkit', user?.id, emptyBrandKit)
  const [cursor, setCursor] = useState(() => {
    const d = new Date()
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })
  const [editing, setEditing] = useState<PlannedPost | null>(null)
  const [platformFilter, setPlatformFilter] = useState<Platform | 'all'>('all')

  const pillarById = useMemo(() => Object.fromEntries(kit.pillars.map((p) => [p.id, p])), [kit.pillars])
  const today = toISO(new Date())

  const cells = useMemo(() => {
    const first = new Date(cursor)
    const offset = (first.getDay() + 6) % 7 // Monday-first
    const start = new Date(first.getFullYear(), first.getMonth(), 1 - offset)
    return Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i))
  }, [cursor])

  const visible = posts.filter((p) => platformFilter === 'all' || p.platform === platformFilter)
  const ideas = visible.filter((p) => !p.date)
  const monthPrefix = `${cursor.getFullYear()}-${pad(cursor.getMonth() + 1)}`
  const monthPosts = visible.filter((p) => p.date?.startsWith(monthPrefix))

  const balance: Record<string, number> = {}
  monthPosts.forEach((p) => {
    const k = p.pillarId && pillarById[p.pillarId] ? p.pillarId : 'none'
    balance[k] = (balance[k] || 0) + 1
  })

  const save = (post: PlannedPost) => {
    const clean = { ...post, title: post.title.trim() || 'Senza titolo', status: !post.date && post.status !== 'idea' ? 'idea' as const : post.status }
    setPosts((prev) => (prev.some((p) => p.id === post.id) ? prev.map((p) => (p.id === post.id ? clean : p)) : [...prev, clean]))
    setEditing(null)
  }

  const remove = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id))
    setEditing(null)
  }

  const shift = (delta: number) => setCursor((c) => new Date(c.getFullYear(), c.getMonth() + delta, 1))

  return (
    <ProtectedRoute>
      <div className="space-y-7">
        <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Calendario editoriale</h1>
            <p className="mt-2 max-w-xl text-white/55">
              Clicca su un giorno per aggiungere un contenuto. Le idee senza data restano nell&apos;archivio idee.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filtra per piattaforma"
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value as Platform | 'all')}
              className="h-10 rounded-xl border border-white/10 bg-[#17142B] px-3 text-sm text-white outline-none hover:border-white/25 focus:border-[#B9AEF2]"
            >
              <option value="all">Tutte le piattaforme</option>
              {PLATFORMS.map((p) => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </select>
            <button
              onClick={() => setEditing(newPost(toISO(new Date())))}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#E4405F] px-4 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-[#C42A4A]"
            >
              <Plus size={16} /> Nuovo contenuto
            </button>
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                {MONTHS[cursor.getMonth()]} <span className="text-white/40">{cursor.getFullYear()}</span>
              </h2>
              <div className="flex items-center gap-1">
                <button aria-label="Mese precedente" onClick={() => shift(-1)} className="grid h-9 w-9 place-items-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                  <ChevronLeft size={18} />
                </button>
                <button onClick={() => { const d = new Date(); setCursor(new Date(d.getFullYear(), d.getMonth(), 1)) }} className="h-9 rounded-lg px-3 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                  Oggi
                </button>
                <button aria-label="Mese successivo" onClick={() => shift(1)} className="grid h-9 w-9 place-items-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <div className="grid min-w-[720px] grid-cols-7 gap-px overflow-hidden rounded-xl bg-white/[0.06]">
                {WEEKDAYS.map((d) => (
                  <div key={d} className="bg-[#120F22] px-2 py-2 text-xs text-white/45">{d}</div>
                ))}
                {cells.map((d) => {
                  const iso = toISO(d)
                  const inMonth = d.getMonth() === cursor.getMonth()
                  const dayPosts = visible.filter((p) => p.date === iso).sort((a, b) => a.time.localeCompare(b.time))
                  return (
                    <div
                      key={iso}
                      className={`group relative min-h-[112px] bg-[#120F22] p-1.5 transition-colors hover:bg-[#1A1630] ${inMonth ? '' : '[&>*]:opacity-40'}`}
                    >
                      <button
                        onClick={() => setEditing(newPost(iso))}
                        aria-label={`Aggiungi contenuto il ${d.getDate()} ${MONTHS[d.getMonth()]}`}
                        className="flex w-full items-center justify-between px-1 pb-1 text-xs"
                      >
                        <span className={iso === today ? 'grid h-6 w-6 place-items-center rounded-full bg-[#E4405F] font-medium text-white' : 'text-white/55'}>
                          {d.getDate()}
                        </span>
                        <Plus size={13} className="text-white/0 transition-colors group-hover:text-white/50" />
                      </button>
                      <div className="space-y-1">
                        {dayPosts.map((p) => {
                          const pillar = p.pillarId ? pillarById[p.pillarId] : null
                          return (
                            <button
                              key={p.id}
                              onClick={() => setEditing(p)}
                              className={`block w-full truncate rounded-md border px-1.5 py-1 text-left text-[11px] leading-tight transition-all hover:-translate-y-px hover:border-white/40 ${statusStyle[p.status]}`}
                              style={pillar ? { boxShadow: `inset 3px 0 0 ${pillar.color}` } : undefined}
                              title={`${p.title} (${p.status})`}
                            >
                              <span className="text-white/45">{p.time}</span> {p.title}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            {/* Agenda list: the readable view on small screens */}
            <div className="mt-5 md:hidden">
              <h3 className="mb-2 text-sm text-white/55">In {MONTHS[cursor.getMonth()].toLowerCase()}</h3>
              {monthPosts.length === 0 ? (
                <p className="text-sm text-white/45">Ancora nessun contenuto questo mese.</p>
              ) : (
                <ul className="divide-y divide-white/[0.06] rounded-xl border border-white/[0.08]">
                  {[...monthPosts]
                    .sort((a, b) => (a.date! + a.time).localeCompare(b.date! + b.time))
                    .map((p) => {
                      const pillar = p.pillarId ? pillarById[p.pillarId] : null
                      return (
                        <li key={p.id}>
                          <button onClick={() => setEditing(p)} className="flex w-full items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-white/[0.04]">
                            <span className="w-10 shrink-0 text-center">
                              <span className="block font-display text-lg font-bold leading-none text-white">{Number(p.date!.slice(8))}</span>
                              <span className="text-[11px] text-white/45">{p.time}</span>
                            </span>
                            <span className="h-8 w-1 shrink-0 rounded-full" style={{ background: pillar?.color || 'rgba(255,255,255,0.2)' }} />
                            <span className="min-w-0">
                              <span className="block truncate text-sm text-white">{p.title}</span>
                              <span className="text-xs text-white/45">{PLATFORMS.find((x) => x.id === p.platform)?.label}, {p.format.toLowerCase()}, {STATUSES.find((x) => x.id === p.status)?.label.toLowerCase()}</span>
                            </span>
                          </button>
                        </li>
                      )
                    })}
                </ul>
              )}
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <h2 className="font-display text-lg font-semibold text-white">Equilibrio del mese</h2>
              {monthPosts.length === 0 ? (
                <p className="mt-2 text-sm text-white/50">Nessun contenuto in {MONTHS[cursor.getMonth()].toLowerCase()}. Inizia da un giorno qualsiasi.</p>
              ) : (
                <>
                  <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-white/10">
                    {Object.entries(balance).map(([k, n]) => (
                      <span key={k} style={{ width: `${(n / monthPosts.length) * 100}%`, background: pillarById[k]?.color || 'rgba(255,255,255,0.25)' }} />
                    ))}
                  </div>
                  <ul className="mt-4 space-y-2 text-sm">
                    {kit.pillars.map((p) => (
                      <li key={p.id} className="flex items-center justify-between text-white/75">
                        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: p.color }} />{p.name || 'Senza nome'}</span>
                        <span className="text-white/50">{balance[p.id] || 0}</span>
                      </li>
                    ))}
                    {balance.none ? (
                      <li className="flex items-center justify-between text-white/50"><span>Senza pilastro</span><span>{balance.none}</span></li>
                    ) : null}
                  </ul>
                </>
              )}
              <Link href="/dashboard/brand" className="mt-4 inline-block text-sm text-[#B9AEF2] hover:text-white transition-colors">
                Modifica i pilastri nel brand kit
              </Link>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-white">Archivio idee</h2>
                <button
                  onClick={() => setEditing(newPost(null))}
                  aria-label="Aggiungi idea"
                  className="grid h-8 w-8 place-items-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Plus size={16} />
                </button>
              </div>
              {ideas.length === 0 ? (
                <p className="mt-3 flex gap-2 text-sm text-white/50">
                  <Lightbulb size={16} className="mt-0.5 shrink-0" />
                  Annota qui le idee che non hanno ancora una data.
                </p>
              ) : (
                <ul className="mt-3 space-y-1.5">
                  {ideas.map((p) => (
                    <li key={p.id}>
                      <button onClick={() => setEditing(p)} className="w-full truncate rounded-lg border border-dashed border-white/15 px-3 py-2 text-left text-sm text-white/80 transition-colors hover:border-[#B9AEF2]/60 hover:text-white">
                        {p.title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </aside>
        </div>
      </div>

      <AnimatePresence>
        {editing && (
          <PostDialog
            key={editing.id}
            post={editing}
            exists={posts.some((p) => p.id === editing.id)}
            kit={kit}
            onClose={() => setEditing(null)}
            onSave={save}
            onDelete={remove}
          />
        )}
      </AnimatePresence>
      {!ready && <span className="sr-only">Caricamento calendario</span>}
    </ProtectedRoute>
  )
}

function PostDialog({
  post, exists, kit, onClose, onSave, onDelete,
}: {
  post: PlannedPost
  exists: boolean
  kit: BrandKit
  onClose: () => void
  onSave: (p: PlannedPost) => void
  onDelete: (id: string) => void
}) {
  const [draft, setDraft] = useState(post)
  const formats = PLATFORMS.find((p) => p.id === draft.platform)?.formats || []
  const set = <K extends keyof PlannedPost>(k: K, v: PlannedPost[K]) => setDraft((d) => ({ ...d, [k]: v }))

  // Only ever rendered after a click, so document is available.
  return createPortal(
    <motion.div
      className="fixed inset-0 z-[70] grid place-items-end bg-black/60 p-0 backdrop-blur-sm sm:place-items-center sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <motion.form
        role="dialog"
        aria-modal="true"
        aria-labelledby="post-dialog-title"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
        onSubmit={(e) => { e.preventDefault(); onSave(draft) }}
        className="w-full max-w-lg rounded-t-2xl border border-white/10 bg-[#17142B] p-6 sm:rounded-2xl"
      >
        <div className="flex items-center justify-between">
          <h2 id="post-dialog-title" className="font-display text-xl font-bold text-white">
            {exists ? 'Modifica contenuto' : draft.date ? 'Nuovo contenuto' : 'Nuova idea'}
          </h2>
          <button type="button" onClick={onClose} aria-label="Chiudi" className="grid h-9 w-9 place-items-center rounded-lg text-white/60 hover:bg-white/10 hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="pd-title" className="mb-1.5 block text-sm text-white/70">Titolo o hook</label>
            <input id="pd-title" autoFocus className={field} value={draft.title} onChange={(e) => set('title', e.target.value)} placeholder="3 errori nei preventivi" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="pd-date" className="mb-1.5 block text-sm text-white/70">Data</label>
              <input id="pd-date" type="date" className={field + ' [color-scheme:dark]'} value={draft.date || ''} onChange={(e) => set('date', e.target.value || null)} />
            </div>
            <div>
              <label htmlFor="pd-time" className="mb-1.5 block text-sm text-white/70">Ora</label>
              <input id="pd-time" type="time" className={field + ' [color-scheme:dark]'} value={draft.time} onChange={(e) => set('time', e.target.value)} />
            </div>
            <div>
              <label htmlFor="pd-plat" className="mb-1.5 block text-sm text-white/70">Piattaforma</label>
              <select
                id="pd-plat"
                className={field + ' bg-[#17142B]'}
                value={draft.platform}
                onChange={(e) => {
                  const platform = e.target.value as Platform
                  setDraft((d) => ({ ...d, platform, format: PLATFORMS.find((p) => p.id === platform)?.formats[0] || d.format }))
                }}
              >
                {PLATFORMS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="pd-format" className="mb-1.5 block text-sm text-white/70">Formato</label>
              <select id="pd-format" className={field + ' bg-[#17142B]'} value={draft.format} onChange={(e) => set('format', e.target.value)}>
                {formats.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="pd-pillar" className="mb-1.5 block text-sm text-white/70">Pilastro</label>
              <select id="pd-pillar" className={field + ' bg-[#17142B]'} value={draft.pillarId || ''} onChange={(e) => set('pillarId', e.target.value || null)}>
                <option value="">Nessuno</option>
                {kit.pillars.map((p) => <option key={p.id} value={p.id}>{p.name || 'Senza nome'}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="pd-status" className="mb-1.5 block text-sm text-white/70">Stato</label>
              <select id="pd-status" className={field + ' bg-[#17142B]'} value={draft.status} onChange={(e) => set('status', e.target.value as PlannedPost['status'])}>
                {STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="pd-notes" className="mb-1.5 block text-sm text-white/70">Note</label>
            <textarea id="pd-notes" rows={3} className={field} value={draft.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Struttura, riferimenti, call to action" />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          {exists ? (
            <button type="button" onClick={() => onDelete(draft.id)} className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-white/60 transition-colors hover:bg-[#E4405F]/15 hover:text-[#E4405F]">
              <Trash2 size={15} /> Elimina
            </button>
          ) : <span />}
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="rounded-xl px-4 py-2.5 text-sm text-white/70 hover:bg-white/10 hover:text-white transition-colors">Annulla</button>
            <button type="submit" className="whitespace-nowrap rounded-xl bg-[#E4405F] px-5 py-2.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-[#C42A4A]">
              {exists ? 'Salva modifiche' : draft.date ? 'Aggiungi al calendario' : 'Salva idea'}
            </button>
          </div>
        </div>
      </motion.form>
    </motion.div>,
    document.body
  )
}
