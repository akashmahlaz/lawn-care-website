import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Only protect admin routes (except the main admin login page)
  if (pathname.startsWith('/admin') && pathname !== '/admin') {
    // Check for session token in cookies
    const sessionToken = request.cookies.get('authjs.session-token')?.value ||
                        request.cookies.get('__Secure-authjs.session-token')?.value
    
    if (!sessionToken) {
      // Redirect to admin login if no session
      return NextResponse.redirect(new URL('/admin', request.url))
    }
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all admin routes except the main login page
     */
    '/admin/(.*)',
  ],
}
