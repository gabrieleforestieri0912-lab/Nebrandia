import { NextRequest, NextResponse } from 'next/server'
import { getRequestUser } from '@/lib/auth-server'
import Publishing from '@/models/Publishing'
import { linkUrl } from '@/lib/publishing/ayrshare'

/** Restituisce il link alla pagina Ayrshare dove l'utente collega o scollega i propri social. */
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getRequestUser(request)
  if (!user) return NextResponse.json({ error: 'Autenticazione richiesta' }, { status: 401 })
  const { id } = await params
  const profile = await Publishing.profile(user.id, id)
  if (!profile) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  try {
    const url = await linkUrl(profile.profile_key, `${request.nextUrl.origin}/dashboard/publish?linked=1`)
    return NextResponse.json({ url })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'link_failed' }, { status: 502 })
  }
}
