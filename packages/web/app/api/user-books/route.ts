import { NextRequest, NextResponse } from 'next/server';
import { serverRequest, ApiError } from '../../../lib/api/server-client';

export async function GET(request: NextRequest) {
	try {
		const searchParams = request.nextUrl.searchParams;
		const queryString = searchParams.toString();
		const endpoint = `/api/v1/user-books${queryString ? `?${queryString}` : ''}`;

		const response = await serverRequest(endpoint, {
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
					message: error instanceof Error ? error.message : 'Error desconocido',
				},
			},
			{ status: 500 }
		);
	}
}

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();

		const response = await serverRequest('/api/v1/user-books', {
			method: 'POST',
			body: JSON.stringify(body),
		});

		return NextResponse.json(response);
	} catch (error) {
		if (error instanceof ApiError) {
			// Traducir mensajes técnicos a mensajes amigables para el usuario
			let userFriendlyMessage = error.message;
			
			if (error.message === 'INTERNAL_ERROR' || error.code === 'INTERNAL_ERROR') {
				userFriendlyMessage = 'Ocurrió un error al procesar tu solicitud. Por favor, intentá nuevamente más tarde.';
			} else if (error.message.includes('INTERNAL_ERROR')) {
				userFriendlyMessage = 'Ocurrió un error al procesar tu solicitud. Por favor, intentá nuevamente más tarde.';
			}
			
			return NextResponse.json(
				{
					success: false,
					error: {
						message: userFriendlyMessage,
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
					message: 'Ocurrió un error al procesar tu solicitud. Por favor, intentá nuevamente más tarde.',
				},
			},
			{ status: 500 }
		);
	}
}

