import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

function decodeJwt(token: string) {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    
    let base64Url = parts[1]
    let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    while (base64.length % 4) {
      base64 += '='
    }
    
    const jsonPayload = atob(base64)
    return JSON.parse(jsonPayload)
  } catch (error) {
    return null
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Get token from cookies (fallback to token_raw if token is not readable/present)
  const token = request.cookies.get('token')?.value || request.cookies.get('token_raw')?.value

  let user: { userId: string; role: string } | null = null
  if (token) {
    user = decodeJwt(token)
  }

  const isDashboardAdmin = pathname.startsWith('/dashboard/admin')
  const isDashboardOrganizer = pathname.startsWith('/dashboard/organizer')
  const isDashboardUser = pathname.startsWith('/dashboard/user')
  const isDashboardRoot = pathname === '/dashboard'
  
  const isLoginOrRegister = pathname === '/login' || pathname === '/register'

  // 1. Unauthenticated users trying to access protected routes -> redirect to login
  if (!user && (isDashboardAdmin || isDashboardOrganizer || isDashboardUser || isDashboardRoot)) {
    const redirectUrl = new URL('/login', request.url)
    const fullPath = request.nextUrl.pathname + request.nextUrl.search
    redirectUrl.searchParams.set('redirect', fullPath)
    return NextResponse.redirect(redirectUrl)
  }

  // 2. Logged-in users manual access to login/register -> redirect to default dashboard based on role
  if (user && isLoginOrRegister) {
    const role = (user.role || 'USER').toUpperCase()
    let defaultPath = '/dashboard/user'
    if (role === 'ADMIN') {
      defaultPath = '/dashboard/admin'
    } else if (role === 'ORGANIZER') {
      defaultPath = '/dashboard/organizer'
    }
    return NextResponse.redirect(new URL(defaultPath, request.url))
  }

  // 3. Logged-in users access to general /dashboard root route -> redirect to their role dashboard
  if (user && isDashboardRoot) {
    const role = (user.role || 'USER').toUpperCase()
    let defaultPath = '/dashboard/user'
    if (role === 'ADMIN') {
      defaultPath = '/dashboard/admin'
    } else if (role === 'ORGANIZER') {
      defaultPath = '/dashboard/organizer'
    }
    return NextResponse.redirect(new URL(defaultPath, request.url))
  }

  // 4. Role-based protection: check that users only access dashboards matching their role
  if (user) {
    const role = (user.role || 'USER').toUpperCase()

    if (isDashboardAdmin && role !== 'ADMIN') {
      let defaultPath = '/dashboard/user'
      if (role === 'ORGANIZER') {
        defaultPath = '/dashboard/organizer'
      }
      return NextResponse.redirect(new URL(defaultPath, request.url))
    }

    if (isDashboardOrganizer && role !== 'ORGANIZER') {
      let defaultPath = '/dashboard/user'
      if (role === 'ADMIN') {
        defaultPath = '/dashboard/admin'
      }
      return NextResponse.redirect(new URL(defaultPath, request.url))
    }

    if (isDashboardUser && role !== 'USER') {
      let defaultPath = '/dashboard/admin'
      if (role === 'ORGANIZER') {
        defaultPath = '/dashboard/organizer'
      }
      return NextResponse.redirect(new URL(defaultPath, request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/login',
    '/register'
  ],
}
