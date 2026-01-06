'use server';

import { z } from 'zod';
import { apiClient, ApiError } from '../../lib/api/client';
import { getSession } from '../../lib/auth';
import { revalidatePath } from 'next/cache';

const codeSchema = z.object({
	code: z.string().min(1, 'El código es requerido'),
});

export async function activateCodeAction(formData: FormData): Promise<{ success: boolean; error?: string }> {
	const data = Object.fromEntries(formData) as Record<string, string>;
	const parsed = codeSchema.safeParse({ code: data.code });
	
	if (!parsed.success) {
		return {
			success: false,
			error: parsed.error.issues[0]?.message || 'El código ingresado no es válido',
		};
	}

	const session = await getSession();
	if (!session) {
		return {
			success: false,
			error: 'Debes iniciar sesión para agregar libros',
		};
	}

	if (!session.userId) {
		return {
			success: false,
			error: 'No se pudo identificar al usuario',
		};
	}

	try {
		// Activate code by creating a user-book relationship
		const result = await apiClient.createUserBook({
			code: parsed.data.code,
			userId: session.userId,
		});

		if (result.status) {
			revalidatePath('/dashboard');
			return { success: true };
		} else {
			return {
				success: false,
				error: result.message || 'No se pudo agregar el libro. Verificá que el código sea correcto.',
			};
		}
	} catch (error) {
		if (error instanceof ApiError) {
			return {
				success: false,
				error: error.message || 'No se pudo agregar el libro. Verificá que el código sea correcto.',
			};
		}
		return {
			success: false,
			error: 'Error al activar el código. Por favor, intenta nuevamente.',
		};
	}
}


