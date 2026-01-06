import { NextRequest, NextResponse } from 'next/server';
import { serverRequest, ApiError } from '../../../../lib/api/server-client';

// UUID validation regex
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isValidUUID(uuid: string): boolean {
	return UUID_REGEX.test(uuid);
}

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

		if (!isValidUUID(id)) {
			return NextResponse.json(
				{
					success: false,
					error: {
						message: 'El id debe ser un UUID válido',
						code: 400,
					},
				},
				{ status: 400 }
			);
		}

		// Llamar al endpoint del backend
		const endpoint = `/api/v1/books/${id}`;

		// Pasar el token explícitamente para que serverRequest lo use
		const response = await serverRequest(endpoint, {
			method: 'GET',
			headers: {
				'Authorization': `Bearer ${userToken}`,
			},
		});

		// Verificar si la respuesta tiene success: false con error.code
		if (response && typeof response === 'object' && 'status' in response && response.status === false) {
			const errorResponse = response as { status: false; error?: { code?: number | string; message?: string } };
			const errorCode = errorResponse.error?.code;
			
			// Si hay un código de error, usarlo como status HTTP
			if (errorCode && typeof errorCode === 'number') {
				return NextResponse.json(response, { status: errorCode });
			} else if (errorCode && typeof errorCode === 'string') {
				const numericCode = parseInt(errorCode, 10);
				if (!isNaN(numericCode)) {
					return NextResponse.json(response, { status: numericCode });
				}
			}
		}
		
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
					message: 'Error interno del servidor',
					code: 'INTERNAL_ERROR',
				},
			},
			{ status: 500 }
		);
	}
}

