import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifySession } from './lib/session';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const user = await verifySession();

  // Redirect to login if no user and not on login page
  if (!user && pathname !== '/login') {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // Redirect to dashboard if user is logged in and tries to access login page
  if (user && pathname === '/login') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Admin route protection
  if (pathname.startsWith('/admin') && user?.employeeDetails?.role !== 'admin') {
     // Redirect non-admins away from admin pages
     return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Protect all routes except static assets and the login page
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
