/**
 * useUserBook Hook
 * Hook for fetching a single user book by ID with categories and content
 * Uses GET /api/v1/user-books/user-book/:id which returns the book with booksCategories
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import { getUserBookById } from '../lib/api/user-books-browser';
import type { IUserBook } from '@nuba/shared';

export interface UseUserBookState {
	userBook: IUserBook | null;
	book: any | null; // El libro con booksCategories
	loading: boolean;
	error: string | null;
}

export interface UseUserBookActions {
	refresh: () => Promise<void>;
}

export function useUserBook(id: string): UseUserBookState & UseUserBookActions {
	const [userBook, setUserBook] = useState<IUserBook | null>(null);
	const [book, setBook] = useState<any | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const refresh = useCallback(async () => {
		if (!id) {
			setLoading(false);
			return;
		}

		try {
			setLoading(true);
			setError(null);
			// El endpoint /api/v1/user-books/user-book/:id retorna el libro directamente
			// con todas sus categorías y contenidos en la estructura:
			// { status: true, data: { ...book data with booksCategories... } }
			const response = await getUserBookById(id);
			
			// Extraer el libro de la respuesta
			// La respuesta puede venir como { status: true, data: {...} } o directamente como el libro
			const bookData = (response as any).data || response;
			
			// El libro viene directamente con booksCategories
			setBook(bookData);
			
			// Crear un userBook para mantener compatibilidad
			const userBookData = {
				id: id,
				book: bookData,
			} as IUserBook;
			
			setUserBook(userBookData);
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Failed to fetch user book');
			setUserBook(null);
			setBook(null);
		} finally {
			setLoading(false);
		}
	}, [id]);

	useEffect(() => {
		refresh();
	}, [refresh]);

	return {
		userBook,
		book,
		loading,
		error,
		refresh,
	};
}

