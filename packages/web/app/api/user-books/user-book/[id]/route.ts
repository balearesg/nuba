import { NextRequest, NextResponse } from 'next/server';
import { serverRequest, ApiError } from '../../../../../lib/api/server-client';

// UUID validation regex
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isValidUUID(uuid: string): boolean {
	return UUID_REGEX.test(uuid);
}

/**
 * GET /api/user-books/user-book/:id
 * Obtiene un libro del usuario con todas sus categorías y contenidos
 * Mapea a /api/v1/user-books/:id del backend
 */
export async function GET(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> }
) {
	try {
		// Obtener token del header Authorization o de cookies
		const authHeader = request.headers.get('Authorization');
		const tokenFromHeader = authHeader?.startsWith('Bearer ') 
			? authHeader.substring(7) 
			: null;
		
		// También intentar obtener de cookies como fallback
		const { cookies } = await import('next/headers');
		const cookieStore = await cookies();
		const tokenFromCookie = cookieStore.get('nuba_token')?.value;
		
		const userToken = tokenFromHeader || tokenFromCookie;
		
		if (!userToken) {
			return NextResponse.json(
				{
					success: false,
					error: {
						message: 'No hay sesión activa',
						code: 'UNAUTHORIZED',
					},
				},
				{ status: 401 }
			);
		}

		const { id } = await params;

		// Obtener userId de query parameters (requerido y con prioridad absoluta)
		const searchParams = request.nextUrl.searchParams;
		const userId = searchParams.get('userId');

		if (!userId) {
			return NextResponse.json(
				{
					success: false,
					error: {
						message: 'El parámetro userId es requerido',
						code: 400,
					},
				},
				{ status: 400 }
			);
		}

		if (!isValidUUID(userId)) {
			return NextResponse.json(
				{
					success: false,
					error: {
						message: 'El userId debe ser un UUID válido',
						code: 400,
					},
				},
				{ status: 400 }
			);
		}

		// GET requests: userId va en query params, NO en el body
		const endpoint = `/api/v1/user-books/${id}?userId=${userId}`;

		// Usar el endpoint que trae el libro con categorías y contenidos
		// Pasar el token explícitamente para que serverRequest lo use
		const response = await serverRequest(endpoint, {
			method: 'GET',
			headers: {
				'Authorization': `Bearer ${userToken}`,
			},
		});

		return NextResponse.json(response);
	} catch (error) {
		if (error instanceof ApiError) {
			return NextResponse.json(
				{
					success: false,
					error: {
						message: error.message,
						code: error.code,
						details: error.details,
					},
				},
				{ status: error.statusCode }
			);
		}

		return NextResponse.json(
			{
				success: false,
				error: {
					message: error instanceof Error ? error.message : 'Error desconocido',
				},
			},
			{ status: 500 }
		);
	}
}

