/**
 * Base API Client
 * Cliente base para todas las peticiones HTTP al backend
 * Ahora apunta a las API Routes internas de Next.js (BFF pattern)
 */

import { env } from '@/app/env.config';

/**
 * Mapea rutas del backend externo a rutas internas de Next.js
 */
function mapToInternalRoute(endpoint: string): string {
	// Caso especial: /api/v1/auth/user/me → /api/auth/me
	if (endpoint === '/api/v1/auth/user/me') {
		return '/api/auth/me';
	}

	// Mapear /api/v1/auth/* a /api/auth/*
	if (endpoint.startsWith('/api/v1/auth/')) {
		return endpoint.replace('/api/v1/auth/', '/api/auth/');
	}

	// Caso especial: /api/v1/user-books/user-book/:id → /api/user-books/user-book/:id
	// Debe ir antes del mapeo general de user-books
	if (endpoint.startsWith('/api/v1/user-books/user-book/')) {
		return endpoint.replace(
			'/api/v1/user-books/user-book/',
			'/api/user-books/user-book/'
		);
	}

	// Mapear /api/v1/user-books/* a /api/user-books/*
	if (endpoint.startsWith('/api/v1/user-books')) {
		return endpoint.replace('/api/v1/user-books', '/api/user-books');
	}

	// Mapear /api/v1/codes a /api/codes
	if (endpoint.startsWith('/api/v1/codes')) {
		return endpoint.replace('/api/v1/codes', '/api/codes');
	}

	// Mapear /api/v1/books/* a /api/books/*
	if (endpoint.startsWith('/api/v1/books')) {
		return endpoint.replace('/api/v1/books', '/api/books');
	}

	// Si no coincide con ningún patrón, retornar como está
	return endpoint;
}

// Ya no usamos URL externa, solo rutas relativas
const API_URL = '';

export class ApiError extends Error {
	constructor(
		public message: string,
		public statusCode: number,
		public code?: string,
		public details?: unknown
	) {
		super(message);
		this.name = 'ApiError';
	}
}

interface RequestOptions extends RequestInit {
	skipAuth?: boolean;
}

/**
 * Realiza una petición HTTP al backend
 */
export async function apiRequest<T>(
	endpoint: string,
	options: RequestOptions = {}
): Promise<T> {
	const { skipAuth = false, ...fetchOptions } = options;

	// Mapear la ruta del backend externo a la ruta interna de Next.js
	const internalRoute = mapToInternalRoute(endpoint);
	const url = `${API_URL}${internalRoute}`;
	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
		...(fetchOptions.headers as Record<string, string>),
	};

	// Agregar token de autenticación si está disponible y no se debe omitir
	if (!skipAuth && typeof window !== 'undefined') {
		// En el cliente, obtener token de localStorage o cookie
		const token = getTokenFromStorage();
		if (token) {
			headers['Authorization'] = `Bearer ${token}`;
			// Debug: verificar que el token se está enviando
			console.log(`[API Request] Sending token for ${endpoint}`, {
				tokenLength: token.length,
				tokenPrefix: token.substring(0, 20) + '...',
			});
		} else {
			// Debug: avisar si no hay token
			console.warn(`[API Request] No token found for ${endpoint}`, {
				localStorageKeys: Object.keys(localStorage),
				hasNubaToken: localStorage.getItem('nuba_token') !== null,
			});
		}
	} else if (skipAuth) {
		// Asegurarse de que no se envíe token cuando skipAuth es true
		delete headers['Authorization'];
	}

	try {
		const response = await fetch(url, {
			...fetchOptions,
			headers,
		});

		// Manejar respuestas sin contenido
		if (response.status === 204) {
			return {} as T;
		}

		// Intentar parsear JSON, pero manejar errores de parsing
		let data: any;
		const contentType = response.headers.get('content-type');

		if (contentType && contentType.includes('application/json')) {
			try {
				data = await response.json();
			} catch (parseError) {
				// Si no se puede parsear JSON, crear un error genérico
				const text = await response.text();
				throw new ApiError(
					`Error al procesar la respuesta del servidor: ${
						text || 'Respuesta inválida'
					}`,
					response.status,
					'PARSE_ERROR'
				);
			}
		} else {
			// Si no es JSON, leer como texto
			const text = await response.text();
			throw new ApiError(
				text || `Error en la solicitud con estado ${response.status}`,
				response.status,
				'INVALID_RESPONSE'
			);
		}

		if (!response.ok) {
			// El backend puede retornar errores en formato { success: false, error: {...} } o { message: "..." }
			let errorMessage =
				data.error?.message ||
				data.message ||
				`Error en la solicitud con estado ${response.status}`;
			const errorCode = data.error?.code || data.code;
			const errorDetails = data.error?.details || data.details;

			// Traducir mensajes técnicos a mensajes amigables
			if (
				errorMessage === 'INTERNAL_ERROR' ||
				errorCode === 'INTERNAL_ERROR' ||
				errorMessage.includes('INTERNAL_ERROR')
			) {
				errorMessage =
					'Ocurrió un error al procesar tu solicitud. Por favor, intentá nuevamente más tarde.';
			}

			throw new ApiError(
				errorMessage,
				response.status,
				errorCode,
				errorDetails
			);
		}

		// El backend retorna { success: true, data: ... }
		// Si success es false, lanzar error
		if (data.success === false) {
			let errorMessage =
				data.error?.message || data.message || 'Error en la solicitud';
			const errorCode = data.error?.code || data.code;
			const errorDetails = data.error?.details || data.details;

			// Traducir mensajes técnicos a mensajes amigables
			if (
				errorMessage === 'INTERNAL_ERROR' ||
				errorCode === 'INTERNAL_ERROR' ||
				errorMessage.includes('INTERNAL_ERROR')
			) {
				errorMessage =
					'Ocurrió un error al procesar tu solicitud. Por favor, intentá nuevamente más tarde.';
			}

			throw new ApiError(
				errorMessage,
				response.status || 400,
				errorCode,
				errorDetails
			);
		}

		// Debug: verificar estructura de respuesta
		if (
			env.isDevelopment &&
			endpoint.includes('/auth/login')
		) {
			console.log('[apiRequest] Raw response data:', {
				hasSuccess: 'success' in data,
				hasData: 'data' in data,
				keys: Object.keys(data),
				dataStructure: JSON.stringify(data).substring(0, 200),
			});
		}

		// Retornar data.data si existe, sino retornar data completo
		// EXCEPCIÓN: Para respuestas paginadas, mantener la estructura completa
		// porque contienen { success, data, pagination }
		const isPaginatedResponse =
			data &&
			typeof data === 'object' &&
			'success' in data &&
			'data' in data &&
			('pagination' in data || 'total' in data);

		const result = isPaginatedResponse
			? data
			: data.data !== undefined
			? data.data
			: data;

		// Debug: verificar resultado final
		if (
			env.isDevelopment &&
			endpoint.includes('/auth/login')
		) {
			console.log('[apiRequest] Final result:', {
				hasToken: 'token' in result,
				hasUser: 'user' in result,
				resultKeys: Object.keys(result),
			});
		}

		return result;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}

		// Manejar errores de red
		if (error instanceof TypeError && error.message.includes('fetch')) {
			throw new ApiError(
				'Error de conexión. Verifica que el backend esté disponible.',
				0,
				'NETWORK_ERROR'
			);
		}

		throw new ApiError(
			error instanceof Error ? error.message : 'Error desconocido',
			500,
			'UNKNOWN_ERROR'
		);
	}
}

/**
 * Obtiene el token de autenticación desde localStorage o cookie
 */
function getTokenFromStorage(): string | null {
	if (typeof window === 'undefined') {
		return null;
	}

	// Intentar obtener de localStorage primero
	const token = localStorage.getItem('nuba_token');
	if (token) {
		// Verificar que el token no esté vacío o sea inválido
		if (token.trim().length === 0) {
			console.warn('[getTokenFromStorage] Token is empty');
			return null;
		}
		return token;
	}

	// Si no está en localStorage, intentar obtener de cookie
	const cookies = document.cookie.split(';');
	for (const cookie of cookies) {
		const [name, value] = cookie.trim().split('=');
		if (name === 'nuba_token') {
			const decoded = decodeURIComponent(value);
			if (decoded.trim().length > 0) {
				return decoded;
			}
		}
	}

	return null;
}

/**
 * Guarda el token en localStorage
 */
export function saveTokenToStorage(token: string): void {
	if (typeof window !== 'undefined') {
		localStorage.setItem('nuba_token', token);
		// Verificar que se guardó correctamente
		const saved = localStorage.getItem('nuba_token');
		if (saved !== token) {
			console.error('[saveTokenToStorage] Token not saved correctly!', {
				expected: token.substring(0, 20) + '...',
				actual: saved?.substring(0, 20) + '...',
			});
		}
	}
}

/**
 * Elimina el token de localStorage
 */
export function removeTokenFromStorage(): void {
	if (typeof window !== 'undefined') {
		localStorage.removeItem('nuba_token');
	}
}
