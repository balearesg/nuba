/**
 * useBooks Hook
 * Hook for fetching books data
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import { getAllBooks, getBookById } from '../lib/api/books-browser';
import type { IBook, IBooksFilters } from '../lib/types';
import type { GetAllBooksParams } from '../lib/api/books-browser';

export interface UseBooksState {
	books: IBook[];
	loading: boolean;
	error: string | null;
}

export interface UseBooksActions {
	refresh: (params?: GetAllBooksParams) => Promise<void>;
}

export function useBooks(params?: GetAllBooksParams): UseBooksState & UseBooksActions {
	const [books, setBooks] = useState<IBook[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const refresh = useCallback(async (refreshParams?: GetAllBooksParams) => {
		try {
			setLoading(true);
			setError(null);
			const response = await getAllBooks(refreshParams || params);
			setBooks(response.data || []);
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Failed to fetch books');
			setBooks([]);
		} finally {
			setLoading(false);
		}
	}, [params]);

	useEffect(() => {
		refresh();
	}, []); // Only run once on mount

	return {
		books,
		loading,
		error,
		refresh,
	};
}

export interface UseBookState {
	book: IBook | null;
	loading: boolean;
	error: string | null;
}

export interface UseBookActions {
	refresh: () => Promise<void>;
}

export function useBook(id: string): UseBookState & UseBookActions {
	const [book, setBook] = useState<IBook | null>(null);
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
			const bookData = await getBookById(id);
			setBook(bookData);
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Failed to fetch book');
			setBook(null);
		} finally {
			setLoading(false);
		}
	}, [id]);

	useEffect(() => {
		refresh();
	}, [refresh]);

	return {
		book,
		loading,
		error,
		refresh,
	};
}

