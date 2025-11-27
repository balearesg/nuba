'use server';

import { z } from 'zod';
import { createUser, verifyUser } from '../../lib/data';
import { clearSession, setSession } from '../../lib/auth';
import { redirect } from 'next/navigation';

const loginSchema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
});

const registerSchema = z.object({
	name: z.string().min(1),
	surname: z.string().min(1),
	email: z.string().email(),
	password: z.string().min(6),
});

export async function loginAction(formData: FormData): Promise<void> {
	const data = Object.fromEntries(formData) as Record<string, string>;
	const parsed = loginSchema.safeParse({ email: data.email, password: data.password });
	if (!parsed.success) {
		return;
	}
	const user = verifyUser(parsed.data.email, parsed.data.password);
	if (!user) {
		return;
	}
	await setSession(user.id);
	redirect('/dashboard');
}

export async function registerAction(formData: FormData): Promise<void> {
	const data = Object.fromEntries(formData) as Record<string, string>;
	const parsed = registerSchema.safeParse({
		name: data.name,
		surname: data.surname,
		email: data.email,
		password: data.password,
	});
	if (!parsed.success) {
		return;
	}
	try {
		const user = createUser(parsed.data);
		await setSession(user.id);
	} catch (e) {
		// ignore error for form action type; UX messaging can be added later
		return;
	}
	redirect('/dashboard');
}

export async function logoutAction() {
	await clearSession();
	redirect('/');
}

export async function recoverAction(formData: FormData): Promise<void> {
	// Mock: asumimos éxito
	return;
}


