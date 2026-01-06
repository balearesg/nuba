import { NextRequest, NextResponse } from 'next/server';
import { serverRequest, ApiError } from '../../../lib/api/server-client';

// UUID validation regex
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isValidUUID(uuid: string): boolean {
	return UUID_REGEX.test(uuid);
}

export async function GET(request: NextRequest) {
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

		// Construir endpoint con todos los query parameters (incluyendo userId)
		const queryString = searchParams.toString();
		const endpoint = `/api/v1/user-books${queryString ? `?${queryString}` : ''}`;

		// GET requests: userId va en query params, NO en el body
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

export async function POST(request: NextRequest) {
	console.log('[POST /api/user-books] Request iniciada');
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
			console.log('[POST /api/user-books] Error: No hay token de autenticación');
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

		const body = await request.json();
		console.log('[POST /api/user-books] Request body:', { code: body.code, userId: body.userId });

		// Validar que userId esté presente en el body (requerido y con prioridad absoluta)
		if (!body.userId) {
			return NextResponse.json(
				{
					success: false,
					error: {
						message: 'El campo userId es requerido',
						code: 400,
					},
				},
				{ status: 400 }
			);
		}

		if (!isValidUUID(body.userId)) {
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

		// Validar que code esté presente
		if (!body.code || typeof body.code !== 'string' || body.code.trim().length === 0) {
			return NextResponse.json(
				{
					success: false,
					error: {
						message: 'El campo code es requerido y debe tener al menos 1 carácter',
						code: 400,
					},
				},
				{ status: 400 }
			);
		}

		// POST requests: userId va en el body (ya está en body)
		// Pasar el token explícitamente para que serverRequest lo use
		console.log('[POST /api/user-books] Llamando al backend externo...');
		const response = await serverRequest('/api/v1/user-books', {
			method: 'POST',
			body: JSON.stringify({
				code: body.code.trim(),
				userId: body.userId,
			}),
			headers: {
				'Authorization': `Bearer ${userToken}`,
			},
		});

		console.log('[POST /api/user-books] Respuesta del backend:', JSON.stringify(response, null, 2));
		
		// Verificar si la respuesta tiene status: false con error.code
		// El backend puede devolver 200 con status: false y error.code que indica el código HTTP real
		if (response && typeof response === 'object' && 'status' in response && response.status === false) {
			const errorResponse = response as { status: false; error?: { code?: number | string; message?: string } };
			const errorCode = errorResponse.error?.code;
			
			// Si hay un código de error, usarlo como status HTTP
			if (errorCode && typeof errorCode === 'number') {
				console.log('[POST /api/user-books] Respuesta con error, usando error.code como status HTTP:', errorCode);
				return NextResponse.json(response, { status: errorCode });
			} else if (errorCode && typeof errorCode === 'string') {
				// Si el código es un string, intentar convertirlo a número
				const numericCode = parseInt(errorCode, 10);
				if (!isNaN(numericCode)) {
					console.log('[POST /api/user-books] Respuesta con error, usando error.code (string) como status HTTP:', numericCode);
					return NextResponse.json(response, { status: numericCode });
				}
			}
		}
		
		console.log('[POST /api/user-books] Devolviendo respuesta exitosa');
		return NextResponse.json(response);
	} catch (error) {
		console.log('[POST /api/user-books] Error capturado:', error);
		
		if (error instanceof ApiError) {
			console.log('[POST /api/user-books] ApiError - Status:', error.statusCode);
			console.log('[POST /api/user-books] ApiError - Message:', error.message);
			console.log('[POST /api/user-books] ApiError - Code:', error.code);
			console.log('[POST /api/user-books] ApiError - Original Response:', JSON.stringify(error.originalResponse, null, 2));
			
			// Devolver la respuesta exacta del otro backend
			if (error.originalResponse) {
				const errorResponse = NextResponse.json(
					error.originalResponse,
					{ status: error.statusCode }
				);
				console.log('[POST /api/user-books] Devolviendo respuesta original del backend, status:', error.statusCode);
				return errorResponse;
			}
			
			// Fallback si no hay respuesta original
			console.log('[POST /api/user-books] No hay respuesta original, usando fallback');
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

		console.log('[POST /api/user-books] Error desconocido, devolviendo 500');
		return NextResponse.json(
			{
				success: false,
				error: {
					message: 'Ocurrió un error al procesar tu solicitud. Por favor, intentá nuevamente más tarde.',
				},
			},
			{ status: 500 }
		);
	}
}

