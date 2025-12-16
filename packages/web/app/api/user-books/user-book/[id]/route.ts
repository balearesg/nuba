import { NextRequest, NextResponse } from 'next/server';
import { ApiError, serverRequest } from '../../../../../lib/api/server-client';

/**
 * GET /api/user-books/user-book/:id
 * Obtiene un libro del usuario con todas sus categorías y contenidos
 * Mapea a /api/v1/user-books/user-book/:id del backend
 */
export async function GET(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> }
) {
	try {
		const { id } = await params;

		// Usar el endpoint que trae el libro con categorías y contenidos
		const response = await serverRequest(`/api/v1/user-books/${id}`, {
			method: 'GET',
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
					message:
						error instanceof Error
							? error.message
							: 'Error desconocido',
				},
			},
			{ status: 500 }
		);
	}
}
