import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ApiError } from '../../../../lib/api/server-client';
import { env } from '@/app/env.config';
import { customFetch } from '../../../../lib/api/fetch-helper';

const EXTERNAL_API_URL = env.EXTERNAL_API_URL;
const EXTERNAL_API_TOKEN = env.EXTERNAL_API_TOKEN;


export async function GET(request: NextRequest) {
	console.log('[GET /api/auth/me] Iniciando request');
	console.log('[GET /api/auth/me] Environment:', {
		DOCKER: process.env.DOCKER,
		DOCKER_CONTAINER: process.env.DOCKER_CONTAINER,
		COMPOSE_PROJECT_NAME: process.env.COMPOSE_PROJECT_NAME,
		EXTERNAL_API_URL: EXTERNAL_API_URL,
		HAS_EXTERNAL_API_TOKEN: !!EXTERNAL_API_TOKEN,
	});

	try {
		// Get user token from cookies
		const cookieStore = await cookies();
		const userToken = cookieStore.get('nuba_token')?.value;

		console.log('[GET /api/auth/me] Token check:', {
			hasToken: !!userToken,
			tokenLength: userToken?.length || 0,
			tokenPreview: userToken ? `${userToken.substring(0, 20)}...` : 'none',
		});

		if (!userToken) {
			console.log('[GET /api/auth/me] ❌ No token found in cookies');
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
		// Normalize URL to avoid double slashes
		const baseUrl = EXTERNAL_API_URL.replace(/\/+$/, ''); // Remove trailing slashes
		const url = `${baseUrl}/api/v1/auth/user/me`;
		const headers: Record<string, string> = {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${userToken}`, // Use user's token
		};

		// Add system token if configured (some backends might require both)
		if (EXTERNAL_API_TOKEN) {
			headers['X-System-Token'] = EXTERNAL_API_TOKEN;
		}

		console.log('[GET /api/auth/me] Making request:', {
			url,
			method: 'GET',
			hasAuthHeader: !!headers.Authorization,
			hasSystemToken: !!headers['X-System-Token'],
			headersKeys: Object.keys(headers),
		});

		const response = await customFetch(url, {
			method: 'GET',
			headers,
		});

		console.log('[GET /api/auth/me] Response received:', {
			status: response.status,
			statusText: response.statusText,
			ok: response.ok,
			headers: Object.fromEntries(response.headers.entries()),
		});

		if (!response.ok) {
			const errorData = await response.json().catch((parseError) => {
				console.error('[GET /api/auth/me] ❌ Error parsing error response:', parseError);
				return {};
			});
			
			console.error('[GET /api/auth/me] ❌ Request failed:', {
				status: response.status,
				errorData,
			});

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

		console.log('[GET /api/auth/me] ✅ Success:', {
			hasData: !!data,
			hasUserData: !!userData,
			userDataKeys: userData ? Object.keys(userData) : [],
		});

		return NextResponse.json(userData);
	} catch (error) {
		console.error('[GET /api/auth/me] ❌ Exception caught:', {
			error: error instanceof Error ? error.message : String(error),
			stack: error instanceof Error ? error.stack : undefined,
			errorType: error instanceof ApiError ? 'ApiError' : error?.constructor?.name || 'Unknown',
		});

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

