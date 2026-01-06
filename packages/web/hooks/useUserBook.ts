/**
 * useUserBook Hook
 * Hook for fetching a single user book by ID with categories and content
 * Uses GET /api/v1/user-books/user-book/:id which returns the book with booksCategories
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import { getUserBookById } from '../lib/api/user-books-browser';
import { useAuth } from './useAuth';
import { isBookExpired, getExpirationMessage } from '../lib/utils/expiration';
import type { IUserBook } from '../lib/types';

export interface UseUserBookState {
	userBook: IUserBook | null;
	book: any | null; // El libro con booksCategories
	loading: boolean;
	error: string | null;
	errorCode?: number; // Código de error HTTP (ej: 403)
}

export interface UseUserBookActions {
	refresh: () => Promise<void>;
}

export function useUserBook(id: string): UseUserBookState & UseUserBookActions {
	const { user } = useAuth();
	const [userBook, setUserBook] = useState<IUserBook | null>(null);
	const [book, setBook] = useState<any | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [errorCode, setErrorCode] = useState<number | undefined>(undefined);
	const [hasAttemptedLoad, setHasAttemptedLoad] = useState(false);

	const refresh = useCallback(async () => {
		if (!id) {
			setLoading(false);
			setError(null);
			setErrorCode(undefined);
			setHasAttemptedLoad(true);
			return;
		}

		// Si no hay userId, mantener loading en true hasta que haya usuario
		if (!user?.id) {
			setLoading(true);
			setError(null);
			setErrorCode(undefined);
			setHasAttemptedLoad(false);
			return;
		}

		try {
			setLoading(true);
			setError(null);
			setErrorCode(undefined);
			setHasAttemptedLoad(true);
			// El endpoint /api/v1/user-books/user-book/:id retorna el libro directamente
			// con todas sus categorías y contenidos en la estructura:
			// { status: true, data: { ...book data with booksCategories... } }
			const response = await getUserBookById(id, user.id);
			
			// Extraer el libro de la respuesta
			// La respuesta puede venir como { status: true, data: {...} } o directamente como el libro
			const bookData = (response as any).data || response;
			
			// Verificar si el libro está vencido
			// Buscar timeCreated en la respuesta (puede estar en el userBook o en el book)
			// La respuesta puede tener diferentes estructuras:
			// - { data: { ...book data... }, userBook: { timeCreated: ... } }
			// - { data: { userBook: { timeCreated: ... }, ...book data... } }
			// - { timeCreated: ... } (directamente)
			const userBookFromResponse = (response as any).userBook 
				|| (response as any).data?.userBook 
				|| (response as any).data
				|| response;
			const timeCreated = userBookFromResponse?.timeCreated || null;
			
			// Obtener duration del book (número de días válidos)
			const duration = bookData?.duration || 365; // Default 365 días si no está presente
			
			// Si hay timeCreated, verificar si está vencido usando duration del book
			if (timeCreated && isBookExpired(timeCreated, duration)) {
				setError(getExpirationMessage());
				setErrorCode(403);
				setBook(null);
				setUserBook(null);
				return;
			}
			
			// El libro viene directamente con booksCategories
			setBook(bookData);
			
			// Crear un userBook para mantener compatibilidad
			const userBookData = {
				id: id,
				book: bookData,
				timeCreated: timeCreated || undefined,
			} as IUserBook;
			
			setUserBook(userBookData);
		} catch (err) {
			const errorMessage = err instanceof Error ? err.message : 'Failed to fetch user book';
			const statusCode = (err as any)?.statusCode;
			setError(errorMessage);
			setErrorCode(statusCode);
			setUserBook(null);
			setBook(null);
		} finally {
			setLoading(false);
		}
	}, [id, user?.id]);

	useEffect(() => {
		// Solo ejecutar si tenemos id
		if (id) {
			// Si hay userId, intentar cargar
			if (user?.id) {
				refresh();
			}
			// Si no hay userId, mantener loading en true (esperando que el usuario se cargue)
			// No establecer loading a false aquí para evitar mostrar mensajes prematuros
		} else {
			setLoading(false);
			setHasAttemptedLoad(true);
		}
	}, [id, user?.id, refresh]);

	return {
		userBook,
		book,
		loading,
		error,
		errorCode,
		refresh,
	};
}

