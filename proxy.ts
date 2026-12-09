import { NextResponse, type NextRequest } from 'next/server'
import { LANG_COOKIE, LANG_SOURCE_COOKIE, detectLang, isLang } from '@/lib/i18n/config'

/** Pagine pubbliche che un utente già entrato non deve più vedere: va dritto al workspace. */
const GUEST_ONLY = new Set(['/', '/login', '/register'])

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const loggedIn = Boolean(request.cookies.get('token')?.value)

  if (loggedIn && GUEST_ONLY.has(pathname)) {
    const url = request.nextUrl.clone()
    url.pathname = '/dashboard'
    url.search = ''
    return NextResponse.redirect(url)
  }

  const current = request.cookies.get(LANG_COOKIE)?.value
  if (isLang(current)) return NextResponse.next()

  // Prima visita: lingua dal paese di provenienza (Vercel) o dalle lingue del browser.
  const lang = detectLang(request.headers.get('x-vercel-ip-country'), request.headers.get('accept-language'))
  request.cookies.set(LANG_COOKIE, lang)
  const response = NextResponse.next({ request })
  const maxAge = 60 * 60 * 24 * 365
  response.cookies.set(LANG_COOKIE, lang, { path: '/', maxAge, sameSite: 'lax' })
  response.cookies.set(LANG_SOURCE_COOKIE, 'geo', { path: '/', maxAge, sameSite: 'lax' })
  return response
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|manifest.webmanifest|robots.txt|sitemap.xml|opengraph-image|.*\\.(?:png|webp|svg|jpg|jpeg|ico|txt|xml)$).*)'],
}
