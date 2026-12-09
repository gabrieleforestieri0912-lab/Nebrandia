import { NextRequest, NextResponse } from 'next/server'
import { getRequestUser } from '@/lib/auth-server'
import Publishing from '@/models/Publishing'
import { deleteProfile } from '@/lib/publishing/ayrshare'

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getRequestUser(request)
  if (!user) return NextResponse.json({ error: 'Autenticazione richiesta' }, { status: 401 })
  const { id } = await params
  const profile = await Publishing.profile(user.id, id)
  if (!profile) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  try {
    await deleteProfile(profile.profile_key)
  } catch {
    // Il profilo potrebbe essere già stato rimosso su Ayrshare: lo togliamo comunque da Nebrandia.
  }
  await Publishing.removeProfile(user.id, id)
  return NextResponse.json({ ok: true })
}
