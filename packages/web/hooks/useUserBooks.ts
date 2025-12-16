/**
 * useUserBooks Hook
 * Hook for fetching user books data
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import { getAllUserBooks } from '../lib/api/user-books-browser';
import type { IUserBook, IUserBooksFilters } from '@nuba/shared';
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

	const refresh = useCallback(async (refreshParams?: GetAllUserBooksParams) => {
		try {
			setLoading(true);
			setError(null);
			const response = await getAllUserBooks(refreshParams || params);
			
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
		} catch (err) {
			console.error('[useUserBooks] Error:', err);
			setError(err instanceof Error ? err.message : 'Failed to fetch user books');
			setUserBooks([]);
		} finally {
			setLoading(false);
		}
	}, [params]);

	useEffect(() => {
		refresh();
	}, []); // Only run once on mount

	return {
		userBooks,
		loading,
		error,
		refresh,
	};
}

