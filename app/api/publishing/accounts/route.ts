import { NextRequest, NextResponse } from 'next/server'
import { getRequestUser } from '@/lib/auth-server'
import Publishing from '@/models/Publishing'
import { createProfile, isPublishingConfigured, linkedAccounts } from '@/lib/publishing/ayrshare'

/** Gruppi di account per piano: ogni gruppo ha al massimo un account per piattaforma. */
const MAX_GROUPS: Record<string, number> = { free: 1, pro: 2, business: 5, enterprise: 50 }

export async function GET(request: NextRequest) {
  const user = await getRequestUser(request)
  if (!user) return NextResponse.json({ error: 'Autenticazione richiesta' }, { status: 401 })
  const configured = isPublishingConfigured()
  const profiles = configured ? await Publishing.profiles(user.id) : []
  const groups = await Promise.all(
    profiles.map(async (p) => {
      try {
        return { id: p.id, title: p.title, accounts: await linkedAccounts(p.profile_key) }
      } catch {
        return { id: p.id, title: p.title, accounts: [], error: true }
      }
    })
  )
  return NextResponse.json({ configured, groups, maxGroups: MAX_GROUPS[user.plan || 'free'] ?? 1 })
}

export async function POST(request: NextRequest) {
  const user = await getRequestUser(request)
  if (!user) return NextResponse.json({ error: 'Autenticazione richiesta' }, { status: 401 })
  if (!isPublishingConfigured()) return NextResponse.json({ error: 'not_configured' }, { status: 503 })

  const { title } = await request.json().catch(() => ({}))
  const clean = String(title || '').trim().slice(0, 60)
  if (!clean) return NextResponse.json({ error: 'title_required' }, { status: 400 })

  const existing = await Publishing.profiles(user.id)
  if (existing.length >= (MAX_GROUPS[user.plan || 'free'] ?? 1)) {
    return NextResponse.json({ error: 'limit_reached' }, { status: 403 })
  }

  try {
    const key = await createProfile(`${clean} · ${user.id.slice(0, 8)}`)
    const profile = await Publishing.addProfile(user.id, clean, key)
    return NextResponse.json({ id: profile?.id, title: clean, accounts: [] })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'create_failed' }, { status: 502 })
  }
}
