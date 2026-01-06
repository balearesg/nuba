import { NextRequest, NextResponse } from 'next/server';
import { serverRequest, ApiError } from '../../../../lib/api/server-client';

/**
 * Get frontend URL from request
 */
function getFrontendUrl(request: NextRequest): string {
	// Try to get from origin header first
	const origin = request.headers.get('origin');
	if (origin) {
		return origin;
	}

	// Fallback: construct from request URL
	const url = new URL(request.url);
	return `${url.protocol}//${url.host}`;
}

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();

		// Add frontendUrl to the body so the backend can use it for the welcome email login link
		const frontendUrl = getFrontendUrl(request);
		const bodyWithFrontendUrl = {
			...body,
			frontendUrl,
		};

		// serverRequest automatically includes the user token from cookies in the Authorization header
		// The backend requires a valid token when frontendUrl is provided
		const response = await serverRequest<{
			user: {
				id: string;
				email: string;
				names: string;
				lastNames?: string;
				[key: string]: unknown;
			};
			token: string;
			refreshToken?: string;
		}>('/api/v1/auth/register', {
			method: 'POST',
			body: JSON.stringify(bodyWithFrontendUrl),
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

