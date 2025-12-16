import { NextRequest, NextResponse } from 'next/server';
import { serverRequest, ApiError } from '../../../lib/api/server-client';

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();

		const response = await serverRequest('/api/v1/codes', {
			method: 'POST',
			body: JSON.stringify(body),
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

