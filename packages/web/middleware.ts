import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
	const { pathname } = req.nextUrl;
	const session = req.cookies.get('nuba_session')?.value;
	const isAuthed = Boolean(session);

	const protectedPrefixes = ['/dashboard', '/libro', '/perfil', '/admin'];
	const isProtected = protectedPrefixes.some((p) => pathname.startsWith(p));

	if (isProtected && !isAuthed) {
		const url = req.nextUrl.clone();
		url.pathname = '/auth';
		return NextResponse.redirect(url);
	}

	if (pathname === '/auth' && isAuthed) {
		const url = req.nextUrl.clone();
		url.pathname = '/dashboard';
		return NextResponse.redirect(url);
	}

	return NextResponse.next();
}

export const config = {
	matcher: ['/dashboard/:path*', '/libro/:path*', '/perfil/:path*', '/admin/:path*', '/auth'],
};


