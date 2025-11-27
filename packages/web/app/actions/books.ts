'use server';

import { z } from 'zod';
import { activateCodeForUser } from '../../lib/data';
import { getSession } from '../../lib/auth';
import { revalidatePath } from 'next/cache';

const codeSchema = z.object({
	code: z.string().min(6),
});

export async function activateCodeAction(formData: FormData): Promise<void> {
	const data = Object.fromEntries(formData) as Record<string, string>;
	const parsed = codeSchema.safeParse({ code: data.code });
	if (!parsed.success) {
		// Invalid code; ignore return to satisfy form action type.
		return;
	}
	const session = await getSession();
	if (!session) {
		return;
	}
	activateCodeForUser(session.userId, parsed.data.code);
	revalidatePath('/dashboard');
	return;
}


