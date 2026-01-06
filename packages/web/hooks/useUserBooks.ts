/**
 * useUserBooks Hook
 * Hook for fetching user books data
 */

'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { getAllUserBooks } from '../lib/api/user-books-browser';
import type { IUserBook, IUserBooksFilters } from '../lib/types';
import type { GetAllUserBooksParams } from '../lib/api/user-books-browser';

export interface UseUserBooksState {
	userBooks: IUserBook[];
	loading: boolean;
	error: string | null;
}

export interface UseUserBooksActions {
	refresh: (params?: GetAllUserBooksParams) => Promise<void>;
}

export function useUserBooks(params?: GetAllUserBooksParams): UseUserBooksState & UseUserBooksActions {
	const [userBooks, setUserBooks] = useState<IUserBook[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	
	// Refs para evitar múltiples llamadas simultáneas
	const isFetchingRef = useRef(false);
	const lastUserIdRef = useRef<string | undefined>(undefined);
	const hasErrorRef = useRef(false);

	const refresh = useCallback(async (refreshParams?: GetAllUserBooksParams) => {
		// Si no hay params y no hay refreshParams, no hacer la llamada
		const finalParams = refreshParams || params;
		if (!finalParams || !finalParams.userId) {
			setLoading(false);
			setUserBooks([]);
			return;
		}

		// Evitar múltiples llamadas simultáneas
		if (isFetchingRef.current) {
			console.log('[useUserBooks] Ya hay una solicitud en curso, ignorando...');
			return;
		}

		// Si ya hubo un error 500 y es una llamada automática (no manual), no reintentar
		// Si refreshParams está presente, es una llamada manual (botón reintentar), así que permitir
		const isManualRefresh = !!refreshParams;
		if (!isManualRefresh && hasErrorRef.current && lastUserIdRef.current === finalParams.userId) {
			console.log('[useUserBooks] Ya hubo un error para este userId, no reintentando automáticamente...');
			return;
		}

		// Si es un refresh manual, resetear el flag de error
		if (isManualRefresh) {
			hasErrorRef.current = false;
		}

		try {
			isFetchingRef.current = true;
			setLoading(true);
			setError(null);
			hasErrorRef.current = false;
			
			const response = await getAllUserBooks(finalParams);
			
			// La respuesta ahora mantiene la estructura completa: { success: true, data: [...], pagination: {...} }
			// o puede venir como { data: [...] } si apiRequest extrajo data.data
			let books: IUserBook[] = [];
			
			if (Array.isArray(response)) {
				// Si la respuesta es directamente un array
				books = response;
			} else if (response && typeof response === 'object') {
				// Si la respuesta es un objeto, buscar el array en 'data'
				if ('data' in response && Array.isArray(response.data)) {
					books = response.data;
				}
			}
			
			console.log('[useUserBooks] Response:', {
				responseType: typeof response,
				isArray: Array.isArray(response),
				hasData: response && typeof response === 'object' && 'data' in response,
				responseKeys: response && typeof response === 'object' ? Object.keys(response) : [],
				booksCount: books.length,
				firstBook: books[0] ? { id: books[0].id, hasBook: !!(books[0] as any).book } : null,
			});
			
			setUserBooks(books);
			hasErrorRef.current = false;
		} catch (err) {
			console.error('[useUserBooks] Error:', err);
			
			// Verificar si es un error 500
			const isServerError = (err as any)?.statusCode === 500 || 
			                      (err as any)?.code === 500 ||
			                      (err instanceof Error && err.message.includes('500'));
			
			if (isServerError) {
				hasErrorRef.current = true;
				lastUserIdRef.current = finalParams.userId;
				setError('Error del servidor. Por favor, intentá nuevamente más tarde o contactá al soporte.');
			} else {
				setError(err instanceof Error ? err.message : 'No se pudieron cargar los libros');
			}
			
			setUserBooks([]);
		} finally {
			setLoading(false);
			isFetchingRef.current = false;
		}
	}, [params]);

	// Usar userId directamente como dependencia para evitar loops
	const userId = params?.userId;

	useEffect(() => {
		// Resetear flags cuando cambia el userId
		if (userId !== lastUserIdRef.current) {
			hasErrorRef.current = false;
			lastUserIdRef.current = userId;
		}

		// Solo ejecutar si tenemos userId y no hay una solicitud en curso
		if (userId && !isFetchingRef.current && !hasErrorRef.current) {
			refresh();
		} else if (!userId) {
			setLoading(false);
			setUserBooks([]);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [userId]); // Solo dependemos de userId

	return {
		userBooks,
		loading,
		error,
		refresh,
	};
}

