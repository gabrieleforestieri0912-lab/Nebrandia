'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Check, ExternalLink, Image as ImageIcon, Loader2, Plus, RefreshCw, Send, Trash2, X, AlertTriangle, Clock } from 'lucide-react'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useLanguage, useTx } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'

interface Account { platform: string; name: string; username?: string; image?: string; url?: string }
interface Group { id: string; title: string; accounts: Account[]; error?: boolean }
interface Result { profileId: string; platform: string; status: 'success' | 'scheduled' | 'error'; url?: string; error?: string }
interface Publication { id: string; text: string; results: Result[]; status: string; scheduled_at: string | null; created_at: string }

const PLATFORM: Record<string, { label: string; color: string; limit: number; media?: boolean }> = {
  instagram: { label: 'Instagram', color: '#DD2A7B', limit: 2200, media: true },
  tiktok: { label: 'TikTok', color: '#111111', limit: 2200, media: true },
  youtube: { label: 'YouTube', color: '#FF0000', limit: 5000, media: true },
  linkedin: { label: 'LinkedIn', color: '#0A66C2', limit: 3000 },
  facebook: { label: 'Facebook', color: '#1877F2', limit: 63206 },
  threads: { label: 'Threads', color: '#000000', limit: 500 },
  twitter: { label: 'X', color: '#000000', limit: 280 },
  pinterest: { label: 'Pinterest', color: '#E60023', limit: 500, media: true },
  bluesky: { label: 'Bluesky', color: '#1185FE', limit: 300 },
}
const platformLabel = (p: string) => PLATFORM[p]?.label || p
const key = (profileId: string, platform: string) => `${profileId}:${platform}`

export default function PublishPage() {
  const tx = useTx()
  const { language } = useLanguage()
  const { showToast } = useToast()
  const params = useSearchParams()

  const [configured, setConfigured] = useState(true)
  const [groups, setGroups] = useState<Group[]>([])
  const [maxGroups, setMaxGroups] = useState(1)
  const [history, setHistory] = useState<Publication[]>([])
  const [loading, setLoading] = useState(true)

  const [text, setText] = useState(params.get('text') || '')
  const [media, setMedia] = useState<string[]>([])
  const [mediaDraft, setMediaDraft] = useState('')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [schedule, setSchedule] = useState(false)
  const [when, setWhen] = useState('')
  const [sending, setSending] = useState(false)
  const [lastResults, setLastResults] = useState<Result[] | null>(null)

  const [newGroup, setNewGroup] = useState('')
  const [busyGroup, setBusyGroup] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      const [a, p] = await Promise.all([fetch('/api/publishing/accounts'), fetch('/api/publishing/posts')])
      const acc = await a.json()
      const pubs = await p.json()
      setConfigured(acc.configured !== false)
      setGroups(acc.groups || [])
      setMaxGroups(acc.maxGroups || 1)
      setHistory(pubs.publications || [])
    } catch {
      showToast(tx({ it: 'Non riesco a caricare i tuoi account. Riprova tra poco.', en: 'Couldn’t load your accounts. Try again shortly.' }), 'error')
    } finally {
      setLoading(false)
    }
  }, [showToast, tx])

  useEffect(() => {
    load()
  }, [load])

  const groupTitle = (id: string) => groups.find((g) => g.id === id)?.title || ''
  const allTargets = useMemo(() => groups.flatMap((g) => g.accounts.map((a) => ({ group: g, account: a }))), [groups])
  const chosen = allTargets.filter(({ group, account }) => selected.has(key(group.id, account.platform)))
  const chosenPlatforms = [...new Set(chosen.map((c) => c.account.platform))]
  const tooLong = chosenPlatforms.filter((p) => text.length > (PLATFORM[p]?.limit ?? Infinity))
  const needMedia = media.length === 0 ? chosenPlatforms.filter((p) => PLATFORM[p]?.media) : []
  const canSend = !sending && text.trim() && chosen.length > 0 && tooLong.length === 0 && needMedia.length === 0 && (!schedule || when)

  const toggle = (k: string) =>
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(k)) next.delete(k)
      else next.add(k)
      return next
    })

  const addMedia = () => {
    const url = mediaDraft.trim()
    if (!/^https:\/\/\S+$/.test(url)) {
      showToast(tx({ it: 'Incolla un link pubblico che inizi con https://', en: 'Paste a public link starting with https://' }), 'error')
      return
    }
    setMedia((m) => [...m, url].slice(0, 10))
    setMediaDraft('')
  }

  const send = async () => {
    if (!canSend) return
    setSending(true)
    setLastResults(null)
    try {
      const res = await fetch('/api/publishing/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          mediaUrls: media,
          targets: chosen.map(({ group, account }) => ({ profileId: group.id, platform: account.platform })),
          scheduledAt: schedule && when ? new Date(when).toISOString() : undefined,
        }),
      })
      const data = await res.json()
      if (data.results) {
        setLastResults(data.results)
        const ok = data.results.filter((r: Result) => r.status !== 'error').length
        if (ok === data.results.length) {
          showToast(
            schedule
              ? tx({ it: `Programmato su ${ok} account`, en: `Scheduled on ${ok} accounts` })
              : tx({ it: `Pubblicato su ${ok} account`, en: `Published on ${ok} accounts` }),
            'success'
          )
          setText('')
          setMedia([])
        } else {
          showToast(tx({ it: `Riuscito su ${ok} di ${data.results.length} account`, en: `Worked on ${ok} of ${data.results.length} accounts` }), 'error')
        }
        load()
      } else {
        const msg: Record<string, { it: string; en: string }> = {
          invalid_schedule: { it: 'Scegli una data almeno tra un minuto.', en: 'Pick a time at least a minute from now.' },
          media_required: { it: 'Aggiungi un’immagine o un video per queste piattaforme.', en: 'Add an image or video for these platforms.' },
        }
        showToast(tx(msg[data.error] || { it: 'Pubblicazione non riuscita. Riprova.', en: 'Publishing failed. Try again.' }), 'error')
      }
    } catch {
      showToast(tx({ it: 'Pubblicazione non riuscita. Controlla la connessione.', en: 'Publishing failed. Check your connection.' }), 'error')
    } finally {
      setSending(false)
    }
  }

  const createGroup = async () => {
    const title = newGroup.trim()
    if (!title) return
    setBusyGroup('new')
    const res = await fetch('/api/publishing/accounts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })
    const data = await res.json()
    setBusyGroup(null)
    if (!res.ok) {
      showToast(
        data.error === 'limit_reached'
          ? tx({ it: 'Hai raggiunto i gruppi del tuo piano.', en: 'You’ve reached your plan’s group limit.' })
          : tx({ it: 'Gruppo non creato. Riprova.', en: 'Couldn’t create the group. Try again.' }),
        'error'
      )
      return
    }
    setNewGroup('')
    setGroups((g) => [...g, data])
    openLink(data.id)
  }

  const openLink = async (id: string) => {
    setBusyGroup(id)
    const res = await fetch(`/api/publishing/accounts/${id}/link`, { method: 'POST' })
    const data = await res.json()
    setBusyGroup(null)
    if (data.url) window.open(data.url, '_blank', 'noopener')
    else showToast(tx({ it: 'Non riesco ad aprire il collegamento. Riprova.', en: 'Couldn’t open the linking page. Try again.' }), 'error')
  }

  const removeGroup = async (g: Group) => {
    if (!confirm(tx({ it: `Rimuovere "${g.title}" e scollegare i suoi account?`, en: `Remove "${g.title}" and disconnect its accounts?` }))) return
    setBusyGroup(g.id)
    await fetch(`/api/publishing/accounts/${g.id}`, { method: 'DELETE' })
    setBusyGroup(null)
    setGroups((all) => all.filter((x) => x.id !== g.id))
    setSelected((s) => new Set([...s].filter((k) => !k.startsWith(g.id + ':'))))
  }

  const fmt = (iso: string) =>
    new Date(iso).toLocaleString(language === 'en' ? 'en-GB' : 'it-IT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

  return (
    <ProtectedRoute>
      <div className="space-y-7">
        <header>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">{tx({ it: 'Pubblica', en: 'Publish' })}</h1>
          <p className="mt-2 max-w-xl text-ink/55">
            {tx({
              it: 'Scrivi una volta e pubblica su tutti gli account che scegli, nello stesso momento o all’ora che decidi.',
              en: 'Write once and publish to every account you pick, right now or at the time you choose.',
            })}
          </p>
        </header>

        {!configured && (
          <div className="flex gap-3 rounded-2xl border border-flame/30 bg-flame/[0.06] p-5 text-sm text-ink">
            <AlertTriangle size={18} className="mt-0.5 shrink-0 text-flame" />
            <p>
              {tx({
                it: 'La pubblicazione non è ancora attiva su questo spazio. Quando sarà configurata potrai collegare i tuoi account da qui.',
                en: 'Publishing isn’t switched on for this workspace yet. Once it is, you’ll connect your accounts here.',
              })}
            </p>
          </div>
        )}

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          {/* Composer */}
          <section className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
            <label htmlFor="pub-text" className="mb-2 block text-sm text-slate">{tx({ it: 'Testo del post', en: 'Post text' })}</label>
            <textarea
              id="pub-text"
              rows={7}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={tx({ it: 'Cosa vuoi dire oggi?', en: 'What do you want to say today?' })}
              className="w-full resize-y rounded-xl border border-line bg-mist px-4 py-3 text-[0.95rem] text-ink placeholder:text-slate outline-none transition-colors focus:border-tide"
            />
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate">
              <span>{text.length} {tx({ it: 'caratteri', en: 'characters' })}</span>
              {chosenPlatforms.map((p) => (
                <span key={p} className={text.length > PLATFORM[p].limit ? 'text-flame' : ''}>
                  {platformLabel(p)} {text.length}/{PLATFORM[p].limit}
                </span>
              ))}
            </div>

            <div className="mt-5">
              <p className="mb-2 text-sm text-slate">{tx({ it: 'Immagini o video (link pubblici)', en: 'Images or videos (public links)' })}</p>
              <div className="flex gap-2">
                <input
                  value={mediaDraft}
                  onChange={(e) => setMediaDraft(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addMedia())}
                  placeholder="https://…"
                  aria-label={tx({ it: 'Link del file', en: 'File link' })}
                  className="h-10 flex-1 rounded-xl border border-line bg-mist px-3 text-sm text-ink placeholder:text-slate outline-none focus:border-tide"
                />
                <button onClick={addMedia} className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-line px-3 text-sm text-ink hover:bg-ink/5">
                  <ImageIcon size={15} /> {tx({ it: 'Aggiungi', en: 'Add' })}
                </button>
              </div>
              {media.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {media.map((m, i) => (
                    <li key={m + i} className="flex items-center gap-2 rounded-lg bg-mist px-3 py-1.5 text-xs text-ink">
                      <span className="truncate">{m}</span>
                      <button aria-label={tx({ it: 'Rimuovi', en: 'Remove' })} onClick={() => setMedia((all) => all.filter((_, j) => j !== i))} className="ml-auto text-slate hover:text-flame">
                        <X size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6">
              <p className="mb-2 text-sm text-slate">{tx({ it: 'Dove pubblicare', en: 'Where to publish' })}</p>
              {allTargets.length === 0 ? (
                <p className="rounded-xl border border-dashed border-ink/15 px-4 py-4 text-sm text-slate">
                  {loading
                    ? tx({ it: 'Carico i tuoi account…', en: 'Loading your accounts…' })
                    : tx({ it: 'Collega almeno un account nel pannello a destra.', en: 'Connect at least one account in the panel on the right.' })}
                </p>
              ) : (
                <div className="space-y-3">
                  {groups.filter((g) => g.accounts.length).map((g) => (
                    <div key={g.id}>
                      {groups.length > 1 && <p className="mb-1.5 text-xs text-slate">{g.title}</p>}
                      <div className="flex flex-wrap gap-2">
                        {g.accounts.map((a) => {
                          const k = key(g.id, a.platform)
                          const on = selected.has(k)
                          return (
                            <button
                              key={k}
                              role="checkbox"
                              aria-checked={on}
                              onClick={() => toggle(k)}
                              className={`inline-flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3 text-sm transition-colors ${
                                on ? 'border-tide bg-tide/10 text-ink' : 'border-line text-slate hover:border-ink/25 hover:text-ink'
                              }`}
                            >
                              <span className="grid h-6 w-6 place-items-center rounded-full text-[10px] font-semibold text-white" style={{ background: PLATFORM[a.platform]?.color || '#586377' }}>
                                {on ? <Check size={13} /> : platformLabel(a.platform).slice(0, 2)}
                              </span>
                              {a.username ? `@${a.username.replace(/^@/, '')}` : a.name}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                  {allTargets.length > 1 && (
                    <button
                      onClick={() =>
                        setSelected(chosen.length === allTargets.length ? new Set() : new Set(allTargets.map(({ group, account }) => key(group.id, account.platform))))
                      }
                      className="text-sm text-tide hover:text-ink"
                    >
                      {chosen.length === allTargets.length ? tx({ it: 'Deseleziona tutti', en: 'Clear all' }) : tx({ it: 'Seleziona tutti', en: 'Select all' })}
                    </button>
                  )}
                </div>
              )}
            </div>

            {(tooLong.length > 0 || needMedia.length > 0) && (
              <ul className="mt-4 space-y-1 text-sm text-flame">
                {tooLong.length > 0 && (
                  <li>{tx({ it: `Testo troppo lungo per ${tooLong.map(platformLabel).join(', ')}.`, en: `Text is too long for ${tooLong.map(platformLabel).join(', ')}.` })}</li>
                )}
                {needMedia.length > 0 && (
                  <li>{tx({ it: `${needMedia.map(platformLabel).join(', ')} richiede un’immagine o un video.`, en: `${needMedia.map(platformLabel).join(', ')} needs an image or video.` })}</li>
                )}
              </ul>
            )}

            <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
                  <input type="checkbox" checked={schedule} onChange={(e) => setSchedule(e.target.checked)} className="h-4 w-4 accent-tide" />
                  {tx({ it: 'Programma', en: 'Schedule' })}
                </label>
                {schedule && (
                  <input
                    type="datetime-local"
                    value={when}
                    onChange={(e) => setWhen(e.target.value)}
                    aria-label={tx({ it: 'Data e ora', en: 'Date and time' })}
                    className="h-10 rounded-xl border border-line bg-mist px-3 text-sm text-ink outline-none focus:border-tide dark:[color-scheme:dark]"
                  />
                )}
              </div>
              <button
                onClick={send}
                disabled={!canSend}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-flame px-5 text-sm font-medium text-white transition-all hover:bg-flame-deep disabled:cursor-not-allowed disabled:opacity-45"
              >
                {sending ? <Loader2 size={16} className="animate-spin" /> : schedule ? <Clock size={16} /> : <Send size={16} />}
                {chosen.length === 0
                  ? tx({ it: 'Scegli gli account', en: 'Pick accounts' })
                  : schedule
                    ? tx({ it: `Programma su ${chosen.length} account`, en: `Schedule on ${chosen.length} accounts` })
                    : tx({ it: `Pubblica su ${chosen.length} account`, en: `Publish to ${chosen.length} accounts` })}
              </button>
            </div>

            {lastResults && (
              <ul className="mt-4 divide-y divide-line rounded-xl border border-line text-sm">
                {lastResults.map((r) => (
                  <li key={key(r.profileId, r.platform)} className="flex items-center gap-3 px-4 py-2.5">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${r.status === 'error' ? 'bg-flame' : 'bg-tide'}`} />
                    <span className="text-ink">{platformLabel(r.platform)}</span>
                    {groups.length > 1 && <span className="text-slate">{groupTitle(r.profileId)}</span>}
                    <span className="ml-auto truncate text-slate">
                      {r.status === 'error' ? r.error : r.status === 'scheduled' ? tx({ it: 'Programmato', en: 'Scheduled' }) : tx({ it: 'Pubblicato', en: 'Published' })}
                    </span>
                    {r.url && (
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-tide hover:text-ink" aria-label={tx({ it: 'Apri il post', en: 'Open post' })}>
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Accounts + history */}
          <aside className="space-y-6">
            <section className="rounded-2xl border border-line bg-paper p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-ink">{tx({ it: 'Account collegati', en: 'Connected accounts' })}</h2>
                <button onClick={load} aria-label={tx({ it: 'Aggiorna', en: 'Refresh' })} className="grid h-8 w-8 place-items-center rounded-lg text-slate hover:bg-ink/5 hover:text-ink">
                  <RefreshCw size={15} />
                </button>
              </div>
              <p className="mt-1 text-sm text-slate">
                {tx({
                  it: 'Ogni gruppo contiene un account per piattaforma. Crea più gruppi per gestire più profili della stessa piattaforma, per esempio personale e aziendale.',
                  en: 'Each group holds one account per platform. Create more groups to run several profiles on the same platform, such as personal and business.',
                })}
              </p>

              <ul className="mt-4 space-y-3">
                {groups.map((g) => (
                  <li key={g.id} className="rounded-xl border border-line p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-ink">{g.title}</span>
                      <button
                        onClick={() => removeGroup(g)}
                        disabled={busyGroup === g.id}
                        aria-label={tx({ it: `Rimuovi ${g.title}`, en: `Remove ${g.title}` })}
                        className="grid h-7 w-7 place-items-center rounded-lg text-slate hover:bg-flame/10 hover:text-flame"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    {g.accounts.length > 0 ? (
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {g.accounts.map((a) => (
                          <li key={a.platform} className="rounded-md bg-ink/5 px-2 py-0.5 text-xs text-ink">
                            {platformLabel(a.platform)}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-xs text-slate">{tx({ it: 'Nessun account ancora.', en: 'No accounts yet.' })}</p>
                    )}
                    <button
                      onClick={() => openLink(g.id)}
                      disabled={busyGroup === g.id}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm text-tide hover:text-ink"
                    >
                      {busyGroup === g.id ? <Loader2 size={14} className="animate-spin" /> : <ExternalLink size={14} />}
                      {g.accounts.length ? tx({ it: 'Gestisci account', en: 'Manage accounts' }) : tx({ it: 'Collega account', en: 'Connect accounts' })}
                    </button>
                  </li>
                ))}
              </ul>

              {configured && groups.length < maxGroups && (
                <div className="mt-4 flex gap-2">
                  <input
                    value={newGroup}
                    onChange={(e) => setNewGroup(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && createGroup()}
                    placeholder={groups.length ? tx({ it: 'Es. Aziendale', en: 'e.g. Business' }) : tx({ it: 'Es. Personale', en: 'e.g. Personal' })}
                    aria-label={tx({ it: 'Nome del gruppo', en: 'Group name' })}
                    className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-mist px-3 text-sm text-ink placeholder:text-slate outline-none focus:border-tide"
                  />
                  <button
                    onClick={createGroup}
                    disabled={!newGroup.trim() || busyGroup === 'new'}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-ink px-3 text-sm text-paper disabled:opacity-45"
                  >
                    {busyGroup === 'new' ? <Loader2 size={15} className="animate-spin" /> : <Plus size={15} />}
                    {tx({ it: 'Nuovo gruppo', en: 'New group' })}
                  </button>
                </div>
              )}
              {configured && groups.length >= maxGroups && (
                <p className="mt-4 text-xs text-slate">
                  {tx({ it: 'Per altri gruppi passa a un piano superiore.', en: 'Upgrade your plan for more groups.' })}{' '}
                  <Link href="/pricing" className="text-tide hover:text-ink">{tx({ it: 'Vedi i piani', en: 'See plans' })}</Link>
                </p>
              )}
            </section>

            <section className="rounded-2xl border border-line bg-paper p-5">
              <h2 className="font-display text-lg font-semibold text-ink">{tx({ it: 'Ultime pubblicazioni', en: 'Recent posts' })}</h2>
              {history.length === 0 ? (
                <p className="mt-2 text-sm text-slate">{tx({ it: 'Qui vedrai cosa hai pubblicato e dove.', en: 'What you publish, and where, will show up here.' })}</p>
              ) : (
                <ul className="mt-3 space-y-3">
                  {history.slice(0, 8).map((p) => (
                    <li key={p.id} className="border-b border-line pb-3 last:border-0 last:pb-0">
                      <p className="line-clamp-2 text-sm text-ink">{p.text}</p>
                      <p className="mt-1 text-xs text-slate">
                        {fmt(p.scheduled_at || p.created_at)} ·{' '}
                        {p.results.map((r) => (
                          <span key={key(r.profileId, r.platform)} className={r.status === 'error' ? 'text-flame' : ''}>
                            {platformLabel(r.platform)}{r.status === 'error' ? ' ✕' : ''}{' '}
                          </span>
                        ))}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </aside>
        </div>
      </div>
    </ProtectedRoute>
  )
}
