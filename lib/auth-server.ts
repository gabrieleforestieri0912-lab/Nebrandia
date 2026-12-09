import type { NextRequest } from 'next/server'
import jwt from 'jsonwebtoken'
import User from '@/models/User'

/** Utente della richiesta (cookie `token` o header Bearer), oppure null. */
export async function getRequestUser(request: NextRequest) {
  let token = request.cookies.get('token')?.value
  const auth = request.headers.get('authorization')
  if (!token && auth?.startsWith('Bearer ')) token = auth.slice(7)
  if (!token) return null
  try {
    const { userId } = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string }
    return await User.findById(userId)
  } catch {
    return null
  }
}
