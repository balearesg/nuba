'use server';

import { z } from 'zod';
import { apiClient, ApiError } from '../../lib/api/client';
import { clearSession, setSession, getSession } from '../../lib/auth';
import { redirect } from 'next/navigation';

const loginSchema = z.object({
	email: z.string().email('El email debe ser válido'),
	password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
});

const registerSchema = z
	.object({
		name: z.string().min(1, 'El nombre es requerido'),
		surname: z.string().min(1, 'El apellido es requerido'),
		email: z.string().email('El email debe ser válido'),
		password: z
			.string()
			.min(8, 'La contraseña debe tener al menos 8 caracteres')
			.regex(/[A-Z]/, 'La contraseña debe contener al menos una mayúscula')
			.regex(/[a-z]/, 'La contraseña debe contener al menos una minúscula')
			.regex(/[0-9]/, 'La contraseña debe contener al menos un número'),
		password2: z.string().min(1, 'Debes confirmar tu contraseña'),
	})
	.refine((data) => data.password === data.password2, {
		message: 'Las contraseñas no coinciden',
		path: ['password2'],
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
			
			// Manejar errores de credenciales inválidas con un mensaje más expresivo
			if (error.statusCode === 401 || 
				error.code === 'INVALID_CREDENTIALS' ||
				error.message?.toLowerCase().includes('invalid credentials') ||
				error.message?.toLowerCase().includes('credenciales inválidas')) {
				return {
					success: false,
					error: 'El correo electrónico o la contraseña que ingresaste no son correctos. Por favor, verifica tus datos e intenta nuevamente.',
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
		password2: data.password2,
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
		currentPassword: z.string().min(1, 'La contraseña actual es requerida').optional(),
		password: z
			.string()
			.min(8, 'La contraseña debe tener al menos 8 caracteres')
			.regex(/[A-Z]/, 'La contraseña debe contener al menos una mayúscula')
			.regex(/[a-z]/, 'La contraseña debe contener al menos una minúscula')
			.regex(/[0-9]/, 'La contraseña debe contener al menos un número')
			.optional(),
		passwordConfirm: z.string().optional(),
	})
	.refine(
		(data) => {
			// Si se proporciona una nueva contraseña, debe coincidir con la confirmación
			if (data.password && data.password.length > 0) {
				return data.password === data.passwordConfirm;
			}
			return true;
		},
		{
			message: 'Las contraseñas no coinciden',
			path: ['passwordConfirm'],
		},
	)
	.refine(
		(data) => {
			// Si se proporciona una nueva contraseña, se requiere la contraseña actual
			if (data.password && data.password.length > 0) {
				return data.currentPassword && data.currentPassword.length > 0;
			}
			return true;
		},
		{
			message: 'La contraseña actual es requerida para cambiar la contraseña',
			path: ['currentPassword'],
		},
	);

const resetPasswordSchema = z.object({
	token: z.string().min(1, 'El token es requerido'),
	password: z
		.string()
		.min(8, 'La contraseña debe tener al menos 8 caracteres')
		.regex(/[A-Z]/, 'La contraseña debe contener al menos una mayúscula')
		.regex(/[a-z]/, 'La contraseña debe contener al menos una minúscula')
		.regex(/[0-9]/, 'La contraseña debe contener al menos un número'),
	passwordConfirm: z.string().min(1, 'Debes confirmar tu contraseña'),
}).refine((data) => data.password === data.passwordConfirm, {
	message: 'Las contraseñas no coinciden',
	path: ['passwordConfirm'],
});

export async function recoverAction(formData: FormData): Promise<{ success?: boolean; error?: string }> {
	const data = Object.fromEntries(formData) as Record<string, string>;
	const parsed = recoverSchema.safeParse({ email: data.email });

	if (!parsed.success) {
		// En Zod, los errores están en parsed.error.issues, no en parsed.error.errors
		const firstError = parsed.error.issues?.[0];
		return {
			success: false,
			error: firstError?.message || 'Email inválido',
		};
	}

	try {
		await apiClient.forgotPassword({ email: parsed.data.email });
		// Si es exitoso, retornar éxito para mostrar mensaje en pantalla
		return {
			success: true,
		};
	} catch (error) {
		// Manejar errores del backend
		if (error instanceof ApiError) {
			// Si el error es que el email no está registrado (404), retornar el error
			if (error.statusCode === 404) {
				return {
					success: false,
					error: error.message || 'El correo electrónico no está registrado en el sistema',
				};
			}
			// Para otros errores, también retornar el mensaje
			return {
				success: false,
				error: error.message || 'Error al enviar el enlace de recuperación',
			};
		}
		// Para errores desconocidos
		return {
			success: false,
			error: 'Error al enviar el enlace de recuperación. Por favor, intenta nuevamente.',
		};
	}
}

export async function resetPasswordAction(formData: FormData): Promise<{ success?: boolean; error?: string }> {
	const data = Object.fromEntries(formData) as Record<string, string>;
	const parsed = resetPasswordSchema.safeParse({
		token: data.token,
		password: data.password,
		passwordConfirm: data.passwordConfirm,
	});

	if (!parsed.success) {
		const firstError = parsed.error.issues?.[0];
		return {
			success: false,
			error: firstError?.message || 'Datos inválidos',
		};
	}

	try {
		await apiClient.resetPassword({
			token: parsed.data.token,
			password: parsed.data.password,
		});
		return { success: true };
	} catch (error) {
		if (error instanceof ApiError) {
			// Traducir mensajes de error relacionados con el token
			const errorMessage = (error.message || '').toLowerCase();
			const errorCode = error.code ? String(error.code).toLowerCase() : '';
			
			if (
				errorMessage.includes('token') && (errorMessage.includes('expired') || errorMessage.includes('invalid') || errorMessage.includes('expirado') || errorMessage.includes('inválido')) ||
				errorCode === 'invalid_token' ||
				errorCode === 'token_expired'
			) {
				return { success: false, error: 'El enlace de recuperación ha expirado o es inválido. Por favor, solicita uno nuevo.' };
			}
			
			return { success: false, error: error.message || 'Error al restablecer la contraseña' };
		}
		return { success: false, error: 'Error al restablecer la contraseña. Por favor, intenta nuevamente.' };
	}
}

export async function updateProfileAction(formData: FormData): Promise<{ error?: string }> {
	const data = Object.fromEntries(formData) as Record<string, string>;
	
	// Normalizar strings vacíos a undefined para campos opcionales
	const parsed = updateProfileSchema.safeParse({
		name: data.name || undefined,
		surname: data.surname || undefined,
		currentPassword: data.currentPassword || undefined,
		password: data.password || undefined,
		passwordConfirm: data.passwordConfirm || undefined,
	});

	if (!parsed.success) {
		// En Zod, los errores están en parsed.error.issues, no en parsed.error.errors
		const firstError = parsed.error.issues?.[0];
		return { error: firstError?.message || 'Error de validación' };
	}

	try {
		// Si se proporciona una nueva contraseña, actualizarla usando el endpoint change-password
		if (parsed.data.password && parsed.data.password.length > 0 && parsed.data.currentPassword) {
			await apiClient.changePassword({
				currentPassword: parsed.data.currentPassword,
				newPassword: parsed.data.password,
			});
		}

		// TODO: Implementar actualización de nombre y apellido cuando el backend tenga el endpoint
		// Por ahora, solo actualizamos la contraseña si se proporciona
		
		return {};
	} catch (error) {
		if (error instanceof ApiError) {
			// Traducir mensajes de error relacionados con la contraseña
			const errorMessage = (error.message || '').toLowerCase();
			const errorCode = error.code ? String(error.code).toLowerCase() : '';
			
			if (
				errorMessage.includes('current password is incorrect') ||
				errorMessage.includes('contraseña actual incorrecta') ||
				(errorMessage.includes('current password') && errorMessage.includes('incorrect')) ||
				errorCode === 'invalid_password' ||
				errorCode === 'current_password_incorrect'
			) {
				return { error: 'La contraseña actual es incorrecta' };
			}
			
			if (
				(errorMessage.includes('password') && errorMessage.includes('same')) ||
				(errorMessage.includes('contraseña') && errorMessage.includes('misma'))
			) {
				return { error: 'La nueva contraseña debe ser diferente a la contraseña actual' };
			}
			
			return { error: error.message || 'Error al actualizar el perfil' };
		}
		return { error: 'Error al actualizar el perfil' };
	}
}


