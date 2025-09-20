import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Only protect admin sub-routes, allow main admin page for login
  if (pathname.startsWith('/admin/')) {
    // Check for NextAuth session tokens
    const sessionToken = 
      request.cookies.get('authjs.session-token')?.value ||
      request.cookies.get('__Secure-authjs.session-token')?.value
    
    if (!sessionToken) {
      // Redirect to admin login page
      const loginUrl = new URL('/admin', request.url)
      return NextResponse.redirect(loginUrl)
    }
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    // Only match admin sub-routes, not the main /admin page
    '/admin/:path*',
  ],
}
