import { NextResponse } from 'next/server';
import { clearSession } from '../../../../lib/auth';

export async function POST() {
	try {
		// Clear session cookies (nuba_token and nuba_refresh_token)
		await clearSession();

		return NextResponse.json({ success: true });
	} catch (error) {
		return NextResponse.json(
			{
				success: false,
				error: {
					message: error instanceof Error ? error.message : 'Error al cerrar sesión',
				},
			},
			{ status: 500 }
		);
	}
}

