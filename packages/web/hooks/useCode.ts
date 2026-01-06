/**
 * useCode Hook
 * Hook for activating book codes (creates user-book relationship)
 */

'use client';

import { useState, useCallback } from 'react';
import { createUserBook } from '../lib/api/user-books-browser';
import { useAuth } from './useAuth';
import type { CreateUserBookInput } from '../lib/api/user-books-browser';

export interface UseCreateCodeState {
	loading: boolean;
	error: string | null;
}

export interface CreateCodeResponse {
	success: boolean;
	error?: string;
	statusCode?: number;
	hasData?: boolean;
	message?: string;
	bookId?: string;
}

export interface UseCreateCodeActions {
	createCode: (data: { code: string }) => Promise<CreateCodeResponse>;
}

export function useCreateCode(): UseCreateCodeState & UseCreateCodeActions {
	const { user } = useAuth();
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const createCodeHandler = useCallback(async (data: { code: string }) => {
		if (!user?.id) {
			setError('No hay usuario autenticado');
			return { success: false, error: 'No hay usuario autenticado' };
		}

		setLoading(true);
		setError(null);
		try {
			const response = await createUserBook({ 
				code: data.code,
				userId: user.id 
			});
			
			// Verificar si la respuesta tiene status: false (error del backend)
			if (response.status === false && response.error) {
				const errorMessage = response.error.message || 'No se pudo activar el código';
				return { 
					success: false, 
					error: errorMessage
				};
			}
			
			// Extraer bookId de la respuesta (puede estar en diferentes lugares)
			let bookId: string | undefined;
			if (response.data && typeof response.data === 'object' && 'bookId' in response.data) {
				bookId = (response.data as any).bookId;
			} else if ('bookId' in response) {
				bookId = response.bookId;
			}
			
			// Verificar si la respuesta tiene statusCode: 200 y hasData: true
			if (response.statusCode === 200 && response.hasData === true) {
				return { 
					success: true,
					statusCode: response.statusCode,
					hasData: response.hasData,
					message: response.message,
					bookId: bookId
				};
			}
			
			// Si hay bookId pero no statusCode/hasData, también considerar éxito
			if (bookId) {
				return { 
					success: true,
					message: response.message || 'Libro activado correctamente',
					bookId: bookId
				};
			}
			
			// El backend puede retornar success: true o status: true (compatibilidad con respuestas anteriores)
			if (response.success || response.status === true) {
				return { 
					success: true,
					message: response.message,
					bookId: bookId
				};
			}
			
			return { 
				success: false, 
				error: response.message || 'No se pudo activar el código' 
			};
		} catch (err) {
			let errorMessage = 'El código ingresado no es válido';
			
			if (err instanceof Error) {
				const statusCode = (err as any)?.statusCode;
				const errorCode = (err as any)?.code;
				const originalResponse = (err as any)?.originalResponse;
				
				// Si hay una respuesta original del backend con error.message, usarla
				if (originalResponse && originalResponse.error && originalResponse.error.message) {
					errorMessage = originalResponse.error.message;
				} else if (statusCode === 400 || statusCode === 404 || errorCode === 'NOT_FOUND' || errorCode === 'INVALID_CODE') {
					// Si es un error 400/404 o código no encontrado, el código no es válido
					errorMessage = 'El código ingresado no es válido';
				} else if (err.message === 'INTERNAL_ERROR' || err.message.includes('INTERNAL_ERROR')) {
					errorMessage = 'Ocurrió un error al procesar tu solicitud. Por favor, intentá nuevamente más tarde.';
				} else if (err.message && !err.message.includes('INTERNAL_ERROR')) {
					// Si el mensaje indica que el código no es válido, usar nuestro mensaje
					const lowerMessage = err.message.toLowerCase();
					if (lowerMessage.includes('código') && (lowerMessage.includes('inválido') || lowerMessage.includes('no válido') || lowerMessage.includes('no encontrado'))) {
						errorMessage = 'El código ingresado no es válido';
					} else {
						errorMessage = err.message;
					}
				}
			}
			
			setError(errorMessage);
			return { success: false, error: errorMessage };
		} finally {
			setLoading(false);
		}
	}, [user?.id]);

	return {
		loading,
		error,
		createCode: createCodeHandler,
	};
}

