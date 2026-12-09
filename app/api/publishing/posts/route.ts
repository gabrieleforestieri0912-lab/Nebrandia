import { NextRequest, NextResponse } from 'next/server'
import { getRequestUser } from '@/lib/auth-server'
import Publishing, { type PublicationResult, type PublicationTarget } from '@/models/Publishing'
import { MEDIA_REQUIRED, PUBLISH_PLATFORMS, isPublishingConfigured, publish, type PublishPlatform } from '@/lib/publishing/ayrshare'

export async function GET(request: NextRequest) {
  const user = await getRequestUser(request)
  if (!user) return NextResponse.json({ error: 'Autenticazione richiesta' }, { status: 401 })
  if (!isPublishingConfigured()) return NextResponse.json({ publications: [] })
  return NextResponse.json({ publications: await Publishing.publications(user.id) })
}

/**
 * Pubblica lo stesso contenuto su più account in parallelo.
 * body: { text, mediaUrls?: string[], targets: { profileId, platform }[], scheduledAt?: ISO string }
 */
export async function POST(request: NextRequest) {
  const user = await getRequestUser(request)
  if (!user) return NextResponse.json({ error: 'Autenticazione richiesta' }, { status: 401 })
  if (!isPublishingConfigured()) return NextResponse.json({ error: 'not_configured' }, { status: 503 })

  const body = await request.json().catch(() => ({}))
  const text = String(body.text || '').trim()
  const mediaUrls: string[] = Array.isArray(body.mediaUrls)
    ? body.mediaUrls.map((u: unknown) => String(u).trim()).filter((u: string) => /^https:\/\//.test(u)).slice(0, 10)
    : []
  const targets: PublicationTarget[] = Array.isArray(body.targets)
    ? body.targets.filter((t: any) => t && typeof t.profileId === 'string' && PUBLISH_PLATFORMS.includes(t.platform))
    : []
  const scheduledAt = body.scheduledAt ? new Date(body.scheduledAt) : null

  if (!text) return NextResponse.json({ error: 'text_required' }, { status: 400 })
  if (targets.length === 0) return NextResponse.json({ error: 'targets_required' }, { status: 400 })
  if (scheduledAt && (isNaN(scheduledAt.getTime()) || scheduledAt.getTime() < Date.now() + 60_000)) {
    return NextResponse.json({ error: 'invalid_schedule' }, { status: 400 })
  }
  const needsMedia = targets.filter((t) => MEDIA_REQUIRED.includes(t.platform as PublishPlatform))
  if (needsMedia.length && mediaUrls.length === 0) {
    return NextResponse.json({ error: 'media_required', platforms: [...new Set(needsMedia.map((t) => t.platform))] }, { status: 400 })
  }

  // Raggruppa le piattaforme per gruppo di account: una chiamata Ayrshare per gruppo, tutte in parallelo.
  const profiles = await Publishing.profiles(user.id)
  const byProfile = new Map<string, string[]>()
  for (const t of targets) {
    if (!profiles.some((p) => p.id === t.profileId)) continue
    byProfile.set(t.profileId, [...new Set([...(byProfile.get(t.profileId) || []), t.platform])])
  }
  if (byProfile.size === 0) return NextResponse.json({ error: 'targets_required' }, { status: 400 })

  const results: PublicationResult[] = (
    await Promise.all(
      [...byProfile.entries()].map(async ([profileId, platforms]) => {
        const profile = profiles.find((p) => p.id === profileId)!
        try {
          const res = await publish({
            profileKey: profile.profile_key,
            text,
            platforms,
            mediaUrls,
            scheduleDate: scheduledAt?.toISOString(),
          })
          return res.map((r) => ({ profileId, ...r }))
        } catch (err: any) {
          return platforms.map((platform) => ({ profileId, platform, status: 'error' as const, error: err.message }))
        }
      })
    )
  ).flat()

  const ok = results.filter((r) => r.status !== 'error').length
  const status = ok === 0 ? 'failed' : ok < results.length ? 'partial' : scheduledAt ? 'scheduled' : 'published'
  const publication = await Publishing.addPublication({
    user_id: user.id,
    text,
    media_urls: mediaUrls,
    targets: [...byProfile.entries()].flatMap(([profileId, platforms]) => platforms.map((platform) => ({ profileId, platform }))),
    results,
    status,
    scheduled_at: scheduledAt?.toISOString() || null,
  })

  return NextResponse.json({ status, results, publication }, { status: ok === 0 ? 502 : 200 })
}
