/**
 * Browser API client for books
 * Makes requests to Next.js API routes which proxy to the backend
 */

import type { IBook, IBooksFilters } from '../types';

// Types
export interface GetAllBooksParams extends IBooksFilters {
	page?: number;
	limit?: number;
	order?: string;
	asc?: string;
	des?: string;
}

export interface GetBooksOutput {
	data: IBook[];
	pagination?: {
		page: number;
		limit: number;
		total: number;
		totalPages: number;
	};
}

/**
 * Get token from localStorage
 */
function getToken(): string | null {
	if (typeof window === 'undefined') return null;
	return localStorage.getItem('nuba_token');
}

/**
 * Make API request to Next.js API route
 */
async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
	const token = getToken();
	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
		...(options.headers as Record<string, string> || {}),
	};

	if (token) {
		headers['Authorization'] = `Bearer ${token}`;
	}

	const response = await fetch(endpoint, {
		...options,
		headers,
	});

	if (!response.ok) {
		const errorData = await response.json().catch(() => ({}));
		const error = new Error(errorData.error?.message || errorData.message || 'Request failed');
		(error as any).statusCode = response.status;
		(error as any).code = errorData.error?.code || errorData.code;
		throw error;
	}

	const data = await response.json();
	// Handle both { data: [...] } and direct array responses
	if (data.data !== undefined) {
		return data.data;
	}
	return data;
}

/**
 * Get all books
 */
export async function getAllBooks(params?: GetAllBooksParams): Promise<GetBooksOutput> {
	const queryParams = new URLSearchParams();
	if (params) {
		Object.entries(params).forEach(([key, value]) => {
			if (value !== undefined && value !== null) {
				queryParams.append(key, String(value));
			}
		});
	}

	const queryString = queryParams.toString();
	const endpoint = `/api/books${queryString ? `?${queryString}` : ''}`;
	
	return apiRequest<GetBooksOutput>(endpoint);
}

/**
 * Get book by ID
 */
export async function getBookById(id: string): Promise<IBook> {
	return apiRequest<IBook>(`/api/books/${id}`);
}

