'use server';

import { z } from 'zod';
import { apiClient, ApiError } from '../../lib/api/client';
import { clearSession, setSession, getSession } from '../../lib/auth';
import { redirect } from 'next/navigation';

const loginSchema = z.object({
	email: z.string().email('El email debe ser válido'),
	password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
});

const registerSchema = z.object({
	name: z.string().min(1, 'El nombre es requerido'),
	surname: z.string().min(1, 'El apellido es requerido'),
	email: z.string().email('El email debe ser válido'),
	password: z.string()
		.min(8, 'La contraseña debe tener al menos 8 caracteres')
		.regex(/[A-Z]/, 'La contraseña debe contener al menos una mayúscula')
		.regex(/[a-z]/, 'La contraseña debe contener al menos una minúscula')
		.regex(/[0-9]/, 'La contraseña debe contener al menos un número'),
});

export async function loginAction(formData: FormData): Promise<{ success?: boolean; error?: string; token?: string }> {
	const data = Object.fromEntries(formData) as Record<string, string>;
	const parsed = loginSchema.safeParse({ email: data.email, password: data.password });
	
	if (!parsed.success) {
		// En Zod, los errores están en parsed.error.issues, no en parsed.error.errors
		const firstError = parsed.error.issues?.[0];
		return {
			success: false,
			error: firstError?.message || 'Datos inválidos',
		};
	}

	try {
		console.log('[Login Action] Attempting login for:', parsed.data.email);
		const authResult = await apiClient.login({
			email: parsed.data.email,
			password: parsed.data.password,
		});
		
		console.log('[Login Action] Login successful, authResult:', { 
			hasToken: !!authResult.token, 
			hasUser: !!authResult.user,
			userId: authResult.user?.id 
		});
		
		// Store token in cookie (server-side)
		await setSession(authResult.token);
		
		console.log('[Login Action] Token stored in session');
		
		// Retornar el token para que el cliente lo guarde en localStorage también
		// Esto es necesario porque las cookies httpOnly no son accesibles desde JavaScript
		return { 
			success: true, 
			token: authResult.token // Enviar token al cliente para localStorage
		};
	} catch (error) {
		console.error('[Login Action] Login error:', error);
		if (error instanceof ApiError) {
			console.error('[Login Action] ApiError details:', {
				message: error.message,
				statusCode: error.statusCode,
				code: error.code,
				details: error.details,
			});
			
			// Provide more helpful error messages
			if (error.statusCode === 404) {
				return {
					success: false,
					error: 'El backend no está disponible o el endpoint no existe. Verifica que el backend esté corriendo en http://localhost:3000',
				};
			}
			
			return {
				success: false,
				error: error.message || 'Error al iniciar sesión',
			};
		}
		console.error('[Login Action] Unknown error:', error);
		return {
			success: false,
			error: 'Error al iniciar sesión. Por favor, intenta nuevamente.',
		};
	}
}

export async function registerAction(formData: FormData): Promise<{ success?: boolean; error?: string; token?: string }> {
	const data = Object.fromEntries(formData) as Record<string, string>;
	const parsed = registerSchema.safeParse({
		name: data.name,
		surname: data.surname,
		email: data.email,
		password: data.password,
	});
	
	if (!parsed.success) {
		// En Zod, los errores están en parsed.error.issues, no en parsed.error.errors
		const firstError = parsed.error.issues?.[0];
		return {
			success: false,
			error: firstError?.message || 'Datos inválidos',
		};
	}

	try {
		console.log('[Register Action] Attempting register for:', parsed.data.email);
		const authResult = await apiClient.register({
			email: parsed.data.email,
			name: parsed.data.name,
			password: parsed.data.password,
			lastNames: parsed.data.surname,
		});
		
		console.log('[Register Action] Register successful, authResult:', { 
			hasToken: !!authResult.token, 
			hasUser: !!authResult.user,
			userId: authResult.user?.id 
		});
		
		// Store token in cookie (server-side)
		await setSession(authResult.token);
		
		console.log('[Register Action] Token stored in session');
		
		// Retornar el token para que el cliente lo guarde en localStorage también
		return { 
			success: true, 
			token: authResult.token // Enviar token al cliente para localStorage
		};
	} catch (error) {
		console.error('[Register Action] Register error:', error);
		if (error instanceof ApiError) {
			console.error('[Register Action] ApiError details:', {
				message: error.message,
				statusCode: error.statusCode,
				code: error.code,
				details: error.details,
			});
			return {
				success: false,
				error: error.message || 'Error al registrarse',
			};
		}
		console.error('[Register Action] Unknown error:', error);
		return {
			success: false,
			error: 'Error al registrarse. Por favor, intenta nuevamente.',
		};
	}
}

export async function logoutAction() {
	await apiClient.logout();
	await clearSession();
	redirect('/');
}

const recoverSchema = z.object({
	email: z.string().email('El email debe ser válido'),
});

const updateProfileSchema = z
	.object({
		name: z.string().min(1, 'El nombre es requerido').optional(),
		surname: z.string().min(1, 'El apellido es requerido').optional(),
		password: z.string()
			.min(8, 'La contraseña debe tener al menos 8 caracteres')
			.regex(/[A-Z]/, 'La contraseña debe contener al menos una mayúscula')
			.regex(/[a-z]/, 'La contraseña debe contener al menos una minúscula')
			.regex(/[0-9]/, 'La contraseña debe contener al menos un número'),
		passwordConfirm: z.string().min(1, 'Debes confirmar tu contraseña'),
	})
	.refine((data) => data.password === data.passwordConfirm, {
		message: 'Las contraseñas no coinciden',
		path: ['passwordConfirm'],
	});

export async function recoverAction(formData: FormData): Promise<{ error?: string }> {
	const data = Object.fromEntries(formData) as Record<string, string>;
	const parsed = recoverSchema.safeParse({ email: data.email });

	if (!parsed.success) {
		// En Zod, los errores están en parsed.error.issues, no en parsed.error.errors
		const firstError = parsed.error.issues?.[0];
		return {
			error: firstError?.message || 'Email inválido',
		};
	}

	try {
		await apiClient.forgotPassword({ email: parsed.data.email });
		// Por seguridad, siempre redirigir a la página de confirmación
		// sin revelar si el email existe o no
		redirect('/olvide-contrasenia/enviado');
	} catch (error) {
		// Por seguridad, no revelamos si el email existe o no
		// Redirigir igualmente a la página de confirmación
		redirect('/olvide-contrasenia/enviado');
	}
}

export async function updateProfileAction(formData: FormData): Promise<{ error?: string }> {
	const data = Object.fromEntries(formData) as Record<string, string>;
	
	const parsed = updateProfileSchema.safeParse({
		name: data.name,
		surname: data.surname,
		password: data.password,
		passwordConfirm: data.passwordConfirm,
	});

	if (!parsed.success) {
		// En Zod, los errores están en parsed.error.issues, no en parsed.error.errors
		const firstError = parsed.error.issues?.[0];
		return { error: firstError?.message || 'Error de validación' };
	}

	try {
		// Si se proporciona una nueva contraseña, actualizarla
		if (parsed.data.password && parsed.data.password.length > 0) {
			// Nota: El endpoint changePassword requiere currentPassword
			// Por ahora, si no hay currentPassword, no actualizamos la contraseña
			// TODO: Agregar campo para contraseña actual o crear endpoint separado
			console.warn('[UpdateProfile] Password update requested but currentPassword is required');
		}

		// TODO: Implementar actualización de nombre y apellido cuando el backend tenga el endpoint
		// Por ahora, solo validamos los datos pero no los actualizamos
		
		return {};
	} catch (error) {
		if (error instanceof ApiError) {
			return { error: error.message || 'Error al actualizar el perfil' };
		}
		return { error: 'Error al actualizar el perfil' };
	}
}


