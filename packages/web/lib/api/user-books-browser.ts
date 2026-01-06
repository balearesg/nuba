/**
 * Browser API client for user-books
 * Makes requests to Next.js API routes which proxy to the backend
 */

import type { IUserBook, IUserBooksFilters } from '../types';

// Types
export interface GetAllUserBooksParams extends IUserBooksFilters {
	page?: number;
	limit?: number;
	order?: string;
	asc?: string;
	des?: string;
}

export interface CreateUserBookInput {
	code: string;
	userId?: string;
}

export interface CreateUserBookOutput {
	success?: boolean;
	status?: boolean;
	statusCode?: number;
	hasData?: boolean;
	data?: IUserBook;
	message?: string;
	bookId?: string;
	id?: string;
	error?: {
		message?: string;
		code?: number | string;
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
		// Preservar la respuesta original para que el hook pueda acceder al error.message
		(error as any).originalResponse = errorData;
		throw error;
	}

	const data = await response.json();
	// Handle both { data: [...] } and direct array responses
	// For CreateUserBookOutput, preserve the full response to keep statusCode, hasData, message, bookId, status, error
	// Si la respuesta tiene statusCode, hasData, status, o error, retornar el objeto completo
	if (data.data !== undefined && !('statusCode' in data) && !('hasData' in data) && !('bookId' in data) && !('status' in data) && !('error' in data)) {
		return data.data;
	}
	return data;
}

/**
 * Get all user books
 */
export async function getAllUserBooks(params?: GetAllUserBooksParams): Promise<IUserBook[] | { data: IUserBook[]; pagination?: unknown }> {
	const queryParams = new URLSearchParams();
	if (params) {
		Object.entries(params).forEach(([key, value]) => {
			if (value !== undefined && value !== null) {
				queryParams.append(key, String(value));
			}
		});
	}

	const queryString = queryParams.toString();
	const endpoint = `/api/user-books${queryString ? `?${queryString}` : ''}`;
	
	return apiRequest<IUserBook[] | { data: IUserBook[]; pagination?: unknown }>(endpoint);
}

/**
 * Get user book by ID
 */
export async function getUserBookById(id: string, userId?: string): Promise<any> {
	// Use the special endpoint that returns book with categories and content
	const endpoint = userId 
		? `/api/user-books/${id}?userId=${userId}`
		: `/api/user-books/${id}`;
	return apiRequest(endpoint);
}

/**
 * Create user book (activate code)
 */
export async function createUserBook(input: CreateUserBookInput): Promise<CreateUserBookOutput> {
	return apiRequest<CreateUserBookOutput>('/api/user-books', {
		method: 'POST',
		body: JSON.stringify(input),
	});
}

