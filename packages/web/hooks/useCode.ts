/**
 * useCode Hook
 * Hook for activating book codes (creates user-book relationship)
 */

'use client';

import { useState, useCallback } from 'react';
import { createUserBook } from '../lib/api/user-books-browser';
import type { CreateUserBookInput } from '../lib/api/user-books-browser';

export interface UseCreateCodeState {
	loading: boolean;
	error: string | null;
}

export interface UseCreateCodeActions {
	createCode: (data: { code: string }) => Promise<{ success: boolean; error?: string }>;
}

export function useCreateCode(): UseCreateCodeState & UseCreateCodeActions {
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const createCodeHandler = useCallback(async (data: { code: string }) => {
		setLoading(true);
		setError(null);
		try {
			const response = await createUserBook({ code: data.code });
			
			// El backend puede retornar success: true o status: true
			// Type assertion para manejar diferentes formatos de respuesta
			const responseData = response as any;
			if (responseData.success || responseData.status) {
				return { success: true };
			}
			
			return { 
				success: false, 
				error: responseData.message || 'No se pudo activar el código' 
			};
		} catch (err) {
			let errorMessage = 'No se pudo activar el código. Verificá que el código sea correcto.';
			
			if (err instanceof Error) {
				// Traducir mensajes técnicos a mensajes amigables
				if (err.message === 'INTERNAL_ERROR' || err.message.includes('INTERNAL_ERROR')) {
					errorMessage = 'Ocurrió un error al procesar tu solicitud. Por favor, intentá nuevamente más tarde.';
				} else if (err.message && !err.message.includes('INTERNAL_ERROR')) {
					errorMessage = err.message;
				}
			}
			
			setError(errorMessage);
			return { success: false, error: errorMessage };
		} finally {
			setLoading(false);
		}
	}, []);

	return {
		loading,
		error,
		createCode: createCodeHandler,
	};
}

