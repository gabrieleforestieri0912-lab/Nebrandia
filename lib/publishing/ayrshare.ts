// Client minimo per Ayrshare (https://www.ayrshare.com/docs): un profilo Ayrshare per
// ogni gruppo di account dell'utente, collegamento dei social tramite pagina ospitata
// da Ayrshare (JWT) e pubblicazione su più piattaforme con una sola chiamata.
//
// Variabili d'ambiente:
//   AYRSHARE_API_KEY      chiave API dell'account Ayrshare (piano Business, per i profili utente)
//   AYRSHARE_PRIVATE_KEY  chiave privata per generare il link di collegamento (Social Linking)
//   AYRSHARE_DOMAIN       dominio assegnato da Ayrshare per la pagina di collegamento

const BASE = 'https://api.ayrshare.com/api'

export const PUBLISH_PLATFORMS = [
  'instagram', 'tiktok', 'youtube', 'linkedin', 'facebook', 'threads', 'twitter', 'pinterest', 'bluesky',
] as const
export type PublishPlatform = (typeof PUBLISH_PLATFORMS)[number]

/** Piattaforme che accettano un post solo con almeno un'immagine o un video. */
export const MEDIA_REQUIRED: PublishPlatform[] = ['instagram', 'tiktok', 'youtube', 'pinterest']

export const isPublishingConfigured = () => Boolean(process.env.AYRSHARE_API_KEY)

async function call<T>(path: string, init: { method?: string; body?: unknown; profileKey?: string } = {}): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: init.method || 'GET',
    headers: {
      Authorization: `Bearer ${process.env.AYRSHARE_API_KEY}`,
      'Content-Type': 'application/json',
      ...(init.profileKey ? { 'Profile-Key': init.profileKey } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
    cache: 'no-store',
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok && data?.status !== 'error') throw new Error(data?.message || `Ayrshare HTTP ${res.status}`)
  return data as T
}

export async function createProfile(title: string) {
  const data = await call<{ status: string; profileKey?: string; message?: string }>('/profiles', {
    method: 'POST',
    body: { title },
  })
  if (!data.profileKey) throw new Error(data.message || 'Ayrshare: profilo non creato')
  return data.profileKey
}

export async function deleteProfile(profileKey: string) {
  await call('/profiles', { method: 'DELETE', profileKey, body: { profileKey } })
}

/** Link (valido pochi minuti) alla pagina Ayrshare dove l'utente collega i propri account. */
export async function linkUrl(profileKey: string, redirect?: string) {
  const data = await call<{ url?: string; message?: string }>('/profiles/generateJWT', {
    method: 'POST',
    body: {
      domain: process.env.AYRSHARE_DOMAIN,
      privateKey: (process.env.AYRSHARE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
      profileKey,
      ...(redirect ? { redirect } : {}),
    },
  })
  if (!data.url) throw new Error(data.message || 'Ayrshare: link non generato')
  return data.url
}

export interface LinkedAccount {
  platform: string
  name: string
  username?: string
  image?: string
  url?: string
}

export async function linkedAccounts(profileKey: string): Promise<LinkedAccount[]> {
  const data = await call<{
    activeSocialAccounts?: string[]
    displayNames?: { platform: string; displayName?: string; username?: string; userImage?: string; profileUrl?: string }[]
  }>('/user', { profileKey })
  const names = data.displayNames || []
  return (data.activeSocialAccounts || []).map((platform) => {
    const d = names.find((n) => n.platform === platform)
    return { platform, name: d?.displayName || d?.username || platform, username: d?.username, image: d?.userImage, url: d?.profileUrl }
  })
}

export interface PublishResult {
  platform: string
  status: 'success' | 'scheduled' | 'error'
  url?: string
  error?: string
}

export async function publish(opts: {
  profileKey: string
  text: string
  platforms: string[]
  mediaUrls?: string[]
  scheduleDate?: string
}): Promise<PublishResult[]> {
  const title = opts.text.split('\n')[0].slice(0, 100)
  const data = await call<{
    status: string
    message?: string
    postIds?: { platform: string; status: string; postUrl?: string }[]
    errors?: { platform: string; message: string }[]
  }>('/post', {
    method: 'POST',
    profileKey: opts.profileKey,
    body: {
      post: opts.text,
      platforms: opts.platforms,
      ...(opts.mediaUrls?.length ? { mediaUrls: opts.mediaUrls } : {}),
      ...(opts.scheduleDate ? { scheduleDate: opts.scheduleDate } : {}),
      ...(opts.platforms.includes('youtube') ? { youTubeOptions: { title, visibility: 'public' } } : {}),
    },
  })
  return opts.platforms.map((platform) => {
    const err = data.errors?.find((e) => e.platform === platform)
    if (err) return { platform, status: 'error', error: err.message }
    const ok = data.postIds?.find((p) => p.platform === platform)
    if (ok) return { platform, status: 'success', url: ok.postUrl }
    if (opts.scheduleDate && data.status !== 'error') return { platform, status: 'scheduled' }
    return { platform, status: 'error', error: data.message || 'Errore sconosciuto' }
  })
}
