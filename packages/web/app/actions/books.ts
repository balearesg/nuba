'use server';

import { z } from 'zod';
import { activateCodeForUser } from '../../lib/data';
import { getSession } from '../../lib/auth';
import { revalidatePath } from 'next/cache';

const codeSchema = z.object({
	code: z.string().min(6, 'El código debe tener al menos 6 caracteres'),
});

export async function activateCodeAction(formData: FormData): Promise<{ success: boolean; error?: string }> {
	const data = Object.fromEntries(formData) as Record<string, string>;
	const parsed = codeSchema.safeParse({ code: data.code });
	if (!parsed.success) {
		return {
			success: false,
			error: parsed.error.errors[0]?.message || 'El código ingresado no es válido',
		};
	}
	const session = await getSession();
	if (!session) {
		return {
			success: false,
			error: 'Debes iniciar sesión para agregar libros',
		};
	}
	const result = activateCodeForUser(session.userId, parsed.data.code);
	if (!result.ok) {
		return {
			success: false,
			error: result.error || 'No se pudo agregar el libro. Verificá que el código sea correcto.',
		};
	}
	revalidatePath('/dashboard');
	return { success: true };
}


