'use client'

import { useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Lightbulb, Plus, Send, Trash2, X } from 'lucide-react'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useAuth } from '@/context/AuthContext'
import {
  BrandKit,
  PLATFORMS,
  Platform,
  PlannedPost,
  STATUSES,
  emptyBrandKitFor,
  formatLabel,
  uid,
  useLocalStore,
} from '@/lib/brand-store'
import { useLanguage, useTx } from '@/context/LanguageContext'

const MONTHS_BY_LANG = {
  it: ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}
const WEEKDAYS_BY_LANG = {
  it: ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
}

const statusStyle: Record<PlannedPost['status'], string> = {
  idea: 'border-dashed border-ink/25 text-ink/70',
  bozza: 'border-ink/15 text-ink/85',
  programmato: 'border-tide/60 text-ink',
  pubblicato: 'border-transparent bg-ink/[0.08] text-ink/60 line-through decoration-ink/30',
}

const pad = (n: number) => String(n).padStart(2, '0')
const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

const field =
  'w-full rounded-xl border border-ink/10 bg-ink/[0.04] px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/30 outline-none transition-colors hover:border-ink/20 focus:border-tide'

function newPost(date: string | null): PlannedPost {
  return { id: uid(), title: '', date, time: '18:00', platform: 'instagram', format: 'Carosello', pillarId: null, status: date ? 'bozza' : 'idea', notes: '' }
}

export default function CalendarPage() {
  const tx = useTx()
  const { user } = useAuth()
  const { language } = useLanguage()
  const MONTHS = MONTHS_BY_LANG[language]
  const WEEKDAYS = WEEKDAYS_BY_LANG[language]
  const [posts, setPosts, ready] = useLocalStore<PlannedPost[]>('calendar', user?.id, [])
  const [kit] = useLocalStore<BrandKit>('brandkit', user?.id, emptyBrandKitFor(language))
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
    const clean = { ...post, title: post.title.trim() || tx({ it: 'Senza titolo', en: 'Untitled' }), status: !post.date && post.status !== 'idea' ? 'idea' as const : post.status }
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
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">{tx({ it: "Calendario editoriale", en: "Editorial calendar" })}</h1>
            <p className="mt-2 max-w-xl text-ink/55">
              {tx({
                it: 'Clicca su un giorno per aggiungere un contenuto. Le idee senza data restano nell’archivio idee.',
                en: 'Click a day to add a post. Ideas without a date stay in the ideas backlog.',
              })}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label={tx({ it: "Filtra per piattaforma", en: "Filter by platform" })}
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value as Platform | 'all')}
              className="h-10 rounded-xl border border-ink/10 bg-paper px-3 text-sm text-ink outline-none hover:border-ink/25 focus:border-tide"
            >
              <option value="all">{tx({ it: "Tutte le piattaforme", en: "All platforms" })}</option>
              {PLATFORMS.map((p) => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </select>
            <button
              onClick={() => setEditing(newPost(toISO(new Date())))}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-flame px-4 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-flame-deep"
            >
              <Plus size={16} /> {tx({ it: 'Nuovo contenuto', en: 'New post' })}
            </button>
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
          <section className="rounded-2xl border border-ink/[0.08] bg-ink/[0.02] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                {MONTHS[cursor.getMonth()]} <span className="text-ink/40">{cursor.getFullYear()}</span>
              </h2>
              <div className="flex items-center gap-1">
                <button aria-label={tx({ it: "Mese precedente", en: "Previous month" })} onClick={() => shift(-1)} className="grid h-9 w-9 place-items-center rounded-lg text-ink/70 transition-colors hover:bg-ink/10 hover:text-ink">
                  <ChevronLeft size={18} />
                </button>
                <button onClick={() => { const d = new Date(); setCursor(new Date(d.getFullYear(), d.getMonth(), 1)) }} className="h-9 rounded-lg px-3 text-sm text-ink/70 transition-colors hover:bg-ink/10 hover:text-ink">
                  {tx({ it: "Oggi", en: "Today" })}
                </button>
                <button aria-label={tx({ it: "Mese successivo", en: "Next month" })} onClick={() => shift(1)} className="grid h-9 w-9 place-items-center rounded-lg text-ink/70 transition-colors hover:bg-ink/10 hover:text-ink">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <div className="grid min-w-[720px] grid-cols-7 gap-px overflow-hidden rounded-xl bg-ink/[0.06]">
                {WEEKDAYS.map((d) => (
                  <div key={d} className="bg-mist px-2 py-2 text-xs text-ink/45">{d}</div>
                ))}
                {cells.map((d) => {
                  const iso = toISO(d)
                  const inMonth = d.getMonth() === cursor.getMonth()
                  const dayPosts = visible.filter((p) => p.date === iso).sort((a, b) => a.time.localeCompare(b.time))
                  return (
                    <div
                      key={iso}
                      className={`group relative min-h-[112px] bg-mist p-1.5 transition-colors hover:bg-ink/5 ${inMonth ? '' : '[&>*]:opacity-40'}`}
                    >
                      <button
                        onClick={() => setEditing(newPost(iso))}
                        aria-label={tx({ it: `Aggiungi contenuto il ${d.getDate()} ${MONTHS[d.getMonth()]}`, en: `Add a post on ${MONTHS[d.getMonth()]} ${d.getDate()}` })}
                        className="flex w-full items-center justify-between px-1 pb-1 text-xs"
                      >
                        <span className={iso === today ? 'grid h-6 w-6 place-items-center rounded-full bg-flame font-medium text-white' : 'text-ink/55'}>
                          {d.getDate()}
                        </span>
                        <Plus size={13} className="text-ink/0 transition-colors group-hover:text-ink/50" />
                      </button>
                      <div className="space-y-1">
                        {dayPosts.map((p) => {
                          const pillar = p.pillarId ? pillarById[p.pillarId] : null
                          return (
                            <button
                              key={p.id}
                              onClick={() => setEditing(p)}
                              className={`block w-full truncate rounded-md border px-1.5 py-1 text-left text-[11px] leading-tight transition-all hover:-translate-y-px hover:border-ink/40 ${statusStyle[p.status]}`}
                              style={pillar ? { boxShadow: `inset 3px 0 0 ${pillar.color}` } : undefined}
                              title={`${p.title} (${STATUSES.find((x) => x.id === p.status)?.label[language]})`}
                            >
                              <span className="text-ink/45">{p.time}</span> {p.title}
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
              <h3 className="mb-2 text-sm text-ink/55">{tx({ it: 'A', en: 'In' })} {language === 'it' ? MONTHS[cursor.getMonth()].toLowerCase() : MONTHS[cursor.getMonth()]}</h3>
              {monthPosts.length === 0 ? (
                <p className="text-sm text-ink/45">{tx({ it: "Ancora nessun contenuto questo mese.", en: "Nothing planned this month yet." })}</p>
              ) : (
                <ul className="divide-y divide-ink/[0.06] rounded-xl border border-ink/[0.08]">
                  {[...monthPosts]
                    .sort((a, b) => (a.date! + a.time).localeCompare(b.date! + b.time))
                    .map((p) => {
                      const pillar = p.pillarId ? pillarById[p.pillarId] : null
                      return (
                        <li key={p.id}>
                          <button onClick={() => setEditing(p)} className="flex w-full items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-ink/[0.04]">
                            <span className="w-10 shrink-0 text-center">
                              <span className="block font-display text-lg font-bold leading-none text-ink">{Number(p.date!.slice(8))}</span>
                              <span className="text-[11px] text-ink/45">{p.time}</span>
                            </span>
                            <span className="h-8 w-1 shrink-0 rounded-full" style={{ background: pillar?.color || 'var(--nb-line)' }} />
                            <span className="min-w-0">
                              <span className="block truncate text-sm text-ink">{p.title}</span>
                              <span className="text-xs text-ink/45">{PLATFORMS.find((x) => x.id === p.platform)?.label}, {formatLabel(p.format, language).toLowerCase()}, {STATUSES.find((x) => x.id === p.status)?.label[language].toLowerCase()}</span>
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
            <section className="rounded-2xl border border-ink/[0.08] bg-ink/[0.02] p-5">
              <h2 className="font-display text-lg font-semibold text-ink">{tx({ it: "Equilibrio del mese", en: "This month’s balance" })}</h2>
              {monthPosts.length === 0 ? (
                <p className="mt-2 text-sm text-ink/50">{tx({ it: `Nessun contenuto a ${MONTHS[cursor.getMonth()].toLowerCase()}. Inizia da un giorno qualsiasi.`, en: `Nothing planned for ${MONTHS[cursor.getMonth()]}. Start from any day.` })}</p>
              ) : (
                <>
                  <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-ink/10">
                    {Object.entries(balance).map(([k, n]) => (
                      <span key={k} style={{ width: `${(n / monthPosts.length) * 100}%`, background: pillarById[k]?.color || 'var(--nb-line)' }} />
                    ))}
                  </div>
                  <ul className="mt-4 space-y-2 text-sm">
                    {kit.pillars.map((p) => (
                      <li key={p.id} className="flex items-center justify-between text-ink/75">
                        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: p.color }} />{p.name || tx({ it: 'Senza nome', en: 'Unnamed' })}</span>
                        <span className="text-ink/50">{balance[p.id] || 0}</span>
                      </li>
                    ))}
                    {balance.none ? (
                      <li className="flex items-center justify-between text-ink/50"><span>{tx({ it: 'Senza pilastro', en: 'No pillar' })}</span><span>{balance.none}</span></li>
                    ) : null}
                  </ul>
                </>
              )}
              <Link href="/dashboard/brand" className="mt-4 inline-block text-sm text-tide hover:text-ink transition-colors">
                {tx({ it: "Modifica i pilastri nel brand kit", en: "Edit pillars in the brand kit" })}
              </Link>
            </section>

            <section className="rounded-2xl border border-ink/[0.08] bg-ink/[0.02] p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-ink">{tx({ it: "Archivio idee", en: "Ideas backlog" })}</h2>
                <button
                  onClick={() => setEditing(newPost(null))}
                  aria-label={tx({ it: "Aggiungi idea", en: "Add an idea" })}
                  className="grid h-8 w-8 place-items-center rounded-lg text-ink/60 transition-colors hover:bg-ink/10 hover:text-ink"
                >
                  <Plus size={16} />
                </button>
              </div>
              {ideas.length === 0 ? (
                <p className="mt-3 flex gap-2 text-sm text-ink/50">
                  <Lightbulb size={16} className="mt-0.5 shrink-0" />
                  {tx({ it: "Annota qui le idee che non hanno ancora una data.", en: "Jot down ideas that don’t have a date yet." })}
                </p>
              ) : (
                <ul className="mt-3 space-y-1.5">
                  {ideas.map((p) => (
                    <li key={p.id}>
                      <button onClick={() => setEditing(p)} className="w-full truncate rounded-lg border border-dashed border-ink/15 px-3 py-2 text-left text-sm text-ink/80 transition-colors hover:border-tide/60 hover:text-ink">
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
      {!ready && <span className="sr-only">{tx({ it: "Caricamento calendario", en: "Loading calendar" })}</span>}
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
  const { language } = useLanguage()
  const tx = useTx()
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
        className="w-full max-w-lg rounded-t-2xl border border-ink/10 bg-paper p-6 shadow-2xl sm:rounded-2xl"
      >
        <div className="flex items-center justify-between">
          <h2 id="post-dialog-title" className="font-display text-xl font-bold text-ink">
            {exists ? tx({ it: 'Modifica contenuto', en: 'Edit post' }) : draft.date ? tx({ it: 'Nuovo contenuto', en: 'New post' }) : tx({ it: 'Nuova idea', en: 'New idea' })}
          </h2>
          <button type="button" onClick={onClose} aria-label={tx({ it: "Chiudi", en: "Close" })} className="grid h-9 w-9 place-items-center rounded-lg text-ink/60 hover:bg-ink/10 hover:text-ink">
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="pd-title" className="mb-1.5 block text-sm text-ink/70">{tx({ it: "Titolo o hook", en: "Title or hook" })}</label>
            <input id="pd-title" autoFocus className={field} value={draft.title} onChange={(e) => set('title', e.target.value)} placeholder={tx({ it: "3 errori nei preventivi", en: "3 mistakes in your quotes" })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="pd-date" className="mb-1.5 block text-sm text-ink/70">{tx({ it: "Data", en: "Date" })}</label>
              <input id="pd-date" type="date" className={field + ' dark:[color-scheme:dark]'} value={draft.date || ''} onChange={(e) => set('date', e.target.value || null)} />
            </div>
            <div>
              <label htmlFor="pd-time" className="mb-1.5 block text-sm text-ink/70">{tx({ it: "Ora", en: "Time" })}</label>
              <input id="pd-time" type="time" className={field + ' dark:[color-scheme:dark]'} value={draft.time} onChange={(e) => set('time', e.target.value)} />
            </div>
            <div>
              <label htmlFor="pd-plat" className="mb-1.5 block text-sm text-ink/70">{tx({ it: "Piattaforma", en: "Platform" })}</label>
              <select
                id="pd-plat"
                className={field + ' bg-paper'}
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
              <label htmlFor="pd-format" className="mb-1.5 block text-sm text-ink/70">{tx({ it: "Formato", en: "Format" })}</label>
              <select id="pd-format" className={field + ' bg-paper'} value={draft.format} onChange={(e) => set('format', e.target.value)}>
                {formats.map((f) => <option key={f} value={f}>{formatLabel(f, language)}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="pd-pillar" className="mb-1.5 block text-sm text-ink/70">{tx({ it: "Pilastro", en: "Pillar" })}</label>
              <select id="pd-pillar" className={field + ' bg-paper'} value={draft.pillarId || ''} onChange={(e) => set('pillarId', e.target.value || null)}>
                <option value="">{tx({ it: "Nessuno", en: "None" })}</option>
                {kit.pillars.map((p) => <option key={p.id} value={p.id}>{p.name || tx({ it: 'Senza nome', en: 'Unnamed' })}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="pd-status" className="mb-1.5 block text-sm text-ink/70">{tx({ it: "Stato", en: "Status" })}</label>
              <select id="pd-status" className={field + ' bg-paper'} value={draft.status} onChange={(e) => set('status', e.target.value as PlannedPost['status'])}>
                {STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label[language]}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="pd-notes" className="mb-1.5 block text-sm text-ink/70">{tx({ it: "Note", en: "Notes" })}</label>
            <textarea id="pd-notes" rows={3} className={field} value={draft.notes} onChange={(e) => set('notes', e.target.value)} placeholder={tx({ it: "Struttura, riferimenti, call to action", en: "Structure, references, call to action" })} />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          {exists ? (
            <span className="flex items-center gap-1">
            <Link
              href={`/dashboard/publish?text=${encodeURIComponent([draft.title, draft.notes].filter(Boolean).join('\n\n'))}`}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-ink/70 transition-colors hover:bg-tide/15 hover:text-ink"
            >
              <Send size={15} /> {tx({ it: 'Pubblica', en: 'Publish' })}
            </Link>
            <button type="button" onClick={() => onDelete(draft.id)} className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-ink/60 transition-colors hover:bg-flame/15 hover:text-flame">
              <Trash2 size={15} /> {tx({ it: "Elimina", en: "Delete" })}
            </button>
            </span>
          ) : <span />}
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="rounded-xl px-4 py-2.5 text-sm text-ink/70 hover:bg-ink/10 hover:text-ink transition-colors">{tx({ it: "Annulla", en: "Cancel" })}</button>
            <button type="submit" className="whitespace-nowrap rounded-xl bg-flame px-5 py-2.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-flame-deep">
              {exists ? tx({ it: 'Salva modifiche', en: 'Save changes' }) : draft.date ? tx({ it: 'Aggiungi al calendario', en: 'Add to calendar' }) : tx({ it: 'Salva idea', en: 'Save idea' })}
            </button>
          </div>
        </div>
      </motion.form>
    </motion.div>,
    document.body
  )
}
