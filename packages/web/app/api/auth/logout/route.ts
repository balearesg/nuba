import { NextResponse } from 'next/server';
import { serverRequest, ApiError } from '../../../../lib/api/server-client';

export async function POST() {
	try {
		await serverRequest('/api/v1/auth/logout', {
			method: 'POST',
		});

		return NextResponse.json({ success: true });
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

