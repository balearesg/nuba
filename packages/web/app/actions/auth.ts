'use server';

import { z } from 'zod';
import { createUser, verifyUser, getUserByEmail, updateUser } from '../../lib/data';
import { clearSession, setSession, getSession } from '../../lib/auth';
import { redirect } from 'next/navigation';
import { sendRecoveryEmail, sendWelcomeEmail } from '../../lib/emails';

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
		
		// Enviar email de bienvenida
		const userName = `${parsed.data.name} ${parsed.data.surname}`;
		await sendWelcomeEmail(parsed.data.email, userName);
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

const recoverSchema = z.object({
	email: z.string().email('El email debe ser válido'),
});

const updateProfileSchema = z
	.object({
		name: z.string().min(1, 'El nombre es requerido'),
		surname: z.string().min(1, 'El apellido es requerido'),
		password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
		passwordConfirm: z.string().min(6, 'Debes confirmar tu contraseña'),
	})
	.refine((data) => data.password === data.passwordConfirm, {
		message: 'Las contraseñas no coinciden',
		path: ['passwordConfirm'],
	});

export async function recoverAction(formData: FormData): Promise<void> {
	const data = Object.fromEntries(formData) as Record<string, string>;
	const parsed = recoverSchema.safeParse({ email: data.email });

	if (!parsed.success) {
		return;
	}

	// Verificar que el usuario existe
	const user = getUserByEmail(parsed.data.email);
	if (!user) {
		// Por seguridad, no revelamos si el email existe o no
		// Redirigir igualmente a la página de confirmación
		redirect('/olvide-contrasenia/enviado');
		return;
	}

	// Enviar email de recuperación
	const userName = `${user.name} ${user.surname}`;
	await sendRecoveryEmail(parsed.data.email, userName);

	redirect('/olvide-contrasenia/enviado');
}

export async function updateProfileAction(formData: FormData): Promise<{ error?: string }> {
	const session = await getSession();
	if (!session) {
		return { error: 'No estás autenticado' };
	}

	const data = Object.fromEntries(formData) as Record<string, string>;
	const parsed = updateProfileSchema.safeParse({
		name: data.name,
		surname: data.surname,
		password: data.password,
		passwordConfirm: data.passwordConfirm,
	});

	if (!parsed.success) {
		const firstError = parsed.error.errors[0];
		return { error: firstError?.message || 'Error de validación' };
	}

	const updated = updateUser(session.userId, {
		name: parsed.data.name,
		surname: parsed.data.surname,
		passwordHash: parsed.data.password, // En producción, hashear la contraseña
	});

	if (!updated) {
		return { error: 'No se pudo actualizar el perfil' };
	}

	return {};
}


