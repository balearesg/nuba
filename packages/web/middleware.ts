import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
	const { pathname } = req.nextUrl;
	const session = req.cookies.get('nuba_session')?.value;
	const isAuthed = Boolean(session);

	// Rutas públicas que no requieren autenticación
	const publicRoutes = ['/', '/auth', '/olvide-contrasenia'];
	const isPublicRoute = publicRoutes.some((route) => 
		pathname === route || pathname.startsWith(`${route}/`)
	);

	// Si la ruta es pública, permitir acceso
	if (isPublicRoute) {
		// Si está autenticado y trata de acceder a /auth, redirigir al dashboard
		if (pathname === '/auth' && isAuthed) {
			const url = req.nextUrl.clone();
			url.pathname = '/dashboard';
			return NextResponse.redirect(url);
		}
		return NextResponse.next();
	}

	// Todas las demás rutas requieren autenticación
	if (!isAuthed) {
		const url = req.nextUrl.clone();
		url.pathname = '/auth';
		return NextResponse.redirect(url);
	}

	return NextResponse.next();
}

export const config = {
	matcher: [
		/*
		 * Match all request paths except for the ones starting with:
		 * - api (API routes)
		 * - _next/static (static files)
		 * - _next/image (image optimization files)
		 * - favicon.ico (favicon file)
		 * - public files (public folder)
		 */
		'/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
	],
};


