'use client'

// Client-side persistence for the Brand kit and the editorial calendar.
// Data lives in localStorage, scoped per user id, so the features work without
// a database migration. Moving it to Supabase only requires swapping the
// read/write functions below (see docs/ARCHITETTURA.md).

import { useCallback, useEffect, useState } from 'react'

export type Lang = 'it' | 'en'
type L = { it: string; en: string }

export type ToneAxis = 'formalita' | 'ironia' | 'nettezza' | 'semplicita'

export interface Pillar {
  id: string
  name: string
  description: string
  color: string
}

export interface BrandKit {
  name: string
  role: string
  audience: string
  problem: string
  method: string
  outcome: string
  tone: Record<ToneAxis, number>
  words: string
  avoid: string
  pillars: Pillar[]
  updatedAt?: string
}

export type Platform = 'instagram' | 'tiktok' | 'youtube' | 'linkedin'
export type PostStatus = 'idea' | 'bozza' | 'programmato' | 'pubblicato'

export interface PlannedPost {
  id: string
  title: string
  date: string | null // YYYY-MM-DD, null = in the ideas backlog
  time: string
  platform: Platform
  format: string
  pillarId: string | null
  status: PostStatus
  notes: string
}

export const PILLAR_COLORS = ['#FF5A1F', '#0FA9C6', '#F2B84B', '#5CC8A8', '#7DA7F5']

export const TONE_AXES: { id: ToneAxis; left: L; right: L }[] = [
  { id: 'formalita', left: { it: 'Formale', en: 'Formal' }, right: { it: 'Colloquiale', en: 'Casual' } },
  { id: 'ironia', left: { it: 'Serio', en: 'Serious' }, right: { it: 'Ironico', en: 'Playful' } },
  { id: 'nettezza', left: { it: 'Prudente', en: 'Measured' }, right: { it: 'Netto', en: 'Blunt' } },
  { id: 'semplicita', left: { it: 'Tecnico', en: 'Technical' }, right: { it: 'Semplice', en: 'Plain' } },
]

export const PLATFORMS: { id: Platform; label: string; formats: string[] }[] = [
  { id: 'instagram', label: 'Instagram', formats: ['Carosello', 'Reel', 'Post', 'Storia'] },
  { id: 'tiktok', label: 'TikTok', formats: ['Video', 'Carosello foto', 'Live'] },
  { id: 'youtube', label: 'YouTube', formats: ['Video lungo', 'Short', 'Live'] },
  { id: 'linkedin', label: 'LinkedIn', formats: ['Post', 'Documento', 'Articolo'] },
]

/** Format names are stored in Italian; this maps them for display in English. */
export const FORMAT_EN: Record<string, string> = {
  Carosello: 'Carousel',
  Storia: 'Story',
  'Carosello foto': 'Photo carousel',
  'Video lungo': 'Long-form video',
  Documento: 'Document',
  Articolo: 'Article',
}
export const formatLabel = (format: string, lang: Lang) => (lang === 'en' ? FORMAT_EN[format] || format : format)

export const STATUSES: { id: PostStatus; label: L }[] = [
  { id: 'idea', label: { it: 'Idea', en: 'Idea' } },
  { id: 'bozza', label: { it: 'Bozza', en: 'Draft' } },
  { id: 'programmato', label: { it: 'Programmato', en: 'Scheduled' } },
  { id: 'pubblicato', label: { it: 'Pubblicato', en: 'Published' } },
]

export const emptyBrandKit: BrandKit = {
  name: '',
  role: '',
  audience: '',
  problem: '',
  method: '',
  outcome: '',
  tone: { formalita: 60, ironia: 40, nettezza: 60, semplicita: 70 },
  words: '',
  avoid: '',
  pillars: [
    { id: 'p1', name: 'Mestiere', description: 'Cosa sai fare e come lo fai', color: PILLAR_COLORS[0] },
    { id: 'p2', name: 'Dietro le quinte', description: 'Il lavoro vero, senza filtri', color: PILLAR_COLORS[1] },
    { id: 'p3', name: 'Opinioni', description: 'Le tue posizioni sul tuo settore', color: PILLAR_COLORS[2] },
  ],
}

const DEFAULT_PILLARS_EN: Pillar[] = [
  { id: 'p1', name: 'Craft', description: 'What you do and how you do it', color: PILLAR_COLORS[0] },
  { id: 'p2', name: 'Behind the scenes', description: 'The real work, unfiltered', color: PILLAR_COLORS[1] },
  { id: 'p3', name: 'Opinions', description: 'Where you stand on your industry', color: PILLAR_COLORS[2] },
]

/** Starting kit in the user's language (only the sample pillars differ). */
export const emptyBrandKitFor = (lang: Lang): BrandKit =>
  lang === 'en' ? { ...emptyBrandKit, pillars: DEFAULT_PILLARS_EN } : emptyBrandKit

export const uid = () => Math.random().toString(36).slice(2, 10)

function storageKey(base: string, userId?: string | null) {
  return `nb_${base}_${userId || 'guest'}`
}

export function useLocalStore<T>(base: string, userId: string | null | undefined, initial: T) {
  const key = storageKey(base, userId)
  const [value, setValue] = useState<T>(initial)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key)
      const parsed = raw ? JSON.parse(raw) : null
      if (parsed == null) setValue(initial)
      else if (Array.isArray(initial)) setValue(parsed as T)
      else setValue({ ...(initial as object), ...parsed } as T)
    } catch {
      setValue(initial)
    }
    setReady(true)
    // initial is a stable default; only re-read when the key changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const save = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? (next as (p: T) => T)(prev) : next
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved))
        } catch {}
        return resolved
      })
    },
    [key]
  )

  return [value, save, ready] as const
}

/** Positioning sentence assembled from the guided answers. */
export function positioningSentence(kit: BrandKit, lang: Lang = 'it') {
  const en = lang === 'en'
  const who = kit.audience.trim() || (en ? 'my audience' : 'il mio pubblico')
  const outcome = kit.outcome.trim()
  const method = kit.method.trim()
  const problem = kit.problem.trim()
  if (!outcome && !method && !problem) return ''
  let s = en ? `I help ${who}` : `Aiuto ${who}`
  if (outcome) s += en ? ` ${outcome}` : ` a ${outcome}`
  if (method) s += en ? ` through ${method}` : ` grazie a ${method}`
  if (problem) s += en ? `, without ${problem}` : `, senza ${problem}`
  return s.replace(/\s+/g, ' ').trim() + '.'
}

/** Platform bios derived from the kit (deterministic, no AI call needed). */
export function buildBios(kit: BrandKit, lang: Lang = 'it') {
  const en = lang === 'en'
  const role = kit.role.trim() || 'Creator'
  const who = kit.audience.trim()
  const outcome = kit.outcome.trim()
  const pillars = kit.pillars.map((p) => p.name).filter(Boolean)
  const promise = who && outcome ? (en ? `I help ${who} ${outcome}.` : `Aiuto ${who} a ${outcome}.`) : positioningSentence(kit, lang)
  const list = (n?: number) => (n ? pillars.slice(0, n) : pillars).join(', ').toLowerCase()
  return {
    instagram: [role, promise, pillars.length ? (en ? `Talking about ${list(3)}.` : `Parlo di ${list(3)}.`) : '']
      .filter(Boolean)
      .join('\n'),
    tiktok: [
      promise || role,
      pillars[0] ? (en ? `New videos on ${pillars[0].toLowerCase()} every week.` : `Nuovi video su ${pillars[0].toLowerCase()} ogni settimana.`) : '',
    ]
      .filter(Boolean)
      .join(' '),
    linkedin: [
      `${role}${who ? (en ? ` for ${who}` : ` per ${who}`) : ''}`,
      promise,
      pillars.length ? (en ? `I write about ${list()}.` : `Scrivo di ${list()}.`) : '',
    ]
      .filter(Boolean)
      .join(' | '),
    youtube: [
      kit.name ? (en ? `Hi, I'm ${kit.name}.` : `Ciao, sono ${kit.name}.`) : '',
      promise,
      pillars.length ? (en ? `On this channel: ${list()}.` : `Su questo canale: ${list()}.`) : '',
    ]
      .filter(Boolean)
      .join(' '),
  }
}

export function brandKitCompletion(kit: BrandKit) {
  const checks = [
    kit.role, kit.audience, kit.problem, kit.method, kit.outcome, kit.words,
    kit.pillars.filter((p) => p.name.trim()).length >= 3 ? 'ok' : '',
  ]
  return Math.round((checks.filter((c) => c && c.trim()).length / checks.length) * 100)
}
