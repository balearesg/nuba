import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { getSession } from './lib/auth';

export async function middleware(req: NextRequest) {
	const { pathname } = req.nextUrl;

	// Rutas públicas que no requieren autenticación
	const publicRoutes = ['/', '/auth', '/reset-password', '/verify-email'];
	const isPublicRoute = publicRoutes.some((route) => 
		pathname === route || pathname.startsWith(`${route}/`)
	);

	// Si la ruta es pública, permitir acceso siempre
	if (isPublicRoute) {
		return NextResponse.next();
	}

	// Para rutas protegidas, validar la sesión
	try {
		const session = await getSession();
		
		// Si no hay sesión válida, redirigir a /auth
		if (!session) {
			const url = req.nextUrl.clone();
			url.pathname = '/auth';
			return NextResponse.redirect(url);
		}

		// Si hay sesión válida, permitir acceso
		return NextResponse.next();
	} catch (error) {
		// Si hay error al validar la sesión, redirigir a /auth
		const url = req.nextUrl.clone();
		url.pathname = '/auth';
		return NextResponse.redirect(url);
	}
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


