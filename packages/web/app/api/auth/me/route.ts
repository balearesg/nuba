import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ApiError } from '../../../../lib/api/server-client';

const EXTERNAL_API_URL =
	process.env.EXTERNAL_API_URL ||
	'https://nuba-api-dev-897772267389.us-central1.run.app';

const EXTERNAL_API_TOKEN = process.env.EXTERNAL_API_TOKEN;

export async function GET(request: NextRequest) {
	try {
		// Get user token from cookies
		const cookieStore = await cookies();
		const userToken = cookieStore.get('nuba_token')?.value;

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

		// Make request to backend using user's token
		const url = `${EXTERNAL_API_URL}/api/v1/auth/user/me`;
		const headers: Record<string, string> = {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${userToken}`, // Use user's token
		};

		// Add system token if configured (some backends might require both)
		if (EXTERNAL_API_TOKEN) {
			headers['X-System-Token'] = EXTERNAL_API_TOKEN;
		}

		const response = await fetch(url, {
			method: 'GET',
			headers,
		});

		if (!response.ok) {
			const errorData = await response.json().catch(() => ({}));
			return NextResponse.json(
				{
					success: false,
					error: {
						message: errorData.error?.message || errorData.message || 'Error al obtener usuario',
						code: errorData.error?.code || errorData.code,
					},
				},
				{ status: response.status }
			);
		}

		const data = await response.json();
		const userData = data.data || data;

		return NextResponse.json(userData);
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

