/**
 * Browser-side Books API Client
 * 
 * This module provides functions for books operations from client components.
 * It makes requests directly to the backend API using cookies for authentication.
 */

import type {
	IBook,
	IGetBooksQueryParams,
	IGetBooksOutput,
} from '@nuba/shared';

// Re-export input types for convenience
export type { IGetBooksQueryParams as GetAllBooksParams };

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://nuba-api-dev-897772267389.us-central1.run.app';

/**
 * Custom error class for API errors
 */
class ApiError extends Error {
	constructor(
		message: string,
		public statusCode: number,
		public code?: string,
		public details?: unknown
	) {
		super(message);
		this.name = 'ApiError';
	}
}

/**
 * Handle API response and throw errors if needed
 */
async function handleResponse<T>(response: Response): Promise<T> {
	const responseText = await response.text();
	
	if (!responseText.trim()) {
		if (!response.ok) {
			throw new ApiError(
				`Empty response from server (${response.status} ${response.statusText})`,
				response.status
			);
		}
		throw new ApiError('Empty response from server', 500);
	}
	
	let data;
	try {
		data = JSON.parse(responseText);
	} catch (e) {
		throw new ApiError(
			`Invalid JSON response from server: ${responseText.substring(0, 100)}`,
			response.status
		);
	}

	// Check if response indicates an error
	if (!response.ok || (data.success === false)) {
		if (data.error) {
			const errorMessage = data.error.message || 'Request failed';
			throw new ApiError(
				errorMessage,
				data.error.statusCode || response.status,
				data.error.code || 'UNKNOWN_ERROR',
				data.error.details
			);
		}
		
		throw new ApiError(
			data.message || 'Request failed',
			response.status,
			data.code || 'UNKNOWN_ERROR',
			data.details
		);
	}

	// Return data or data.data depending on response structure
	return (data.data !== undefined ? data.data : data) as T;
}

/**
 * Build query string from params object
 */
function buildQueryParams(params: Record<string, unknown>): string {
	const queryParams = new URLSearchParams();

	Object.entries(params).forEach(([key, value]) => {
		if (value !== undefined && value !== null) {
			if (Array.isArray(value)) {
				value.forEach((v) => queryParams.append(key, String(v)));
			} else {
				queryParams.set(key, String(value));
			}
		}
	});

	return queryParams.toString();
}

/**
 * Get all books
 * GET /api/v1/books
 */
export async function getAllBooks(
	params?: IGetBooksQueryParams
): Promise<IGetBooksOutput> {
	const queryString = params ? `?${buildQueryParams(params as Record<string, unknown>)}` : '';
	const url = `${API_URL}/api/v1/books${queryString}`;

	const response = await fetch(url, {
		method: 'GET',
		headers: {
			'Content-Type': 'application/json',
		},
		credentials: 'include', // Include cookies for authentication
	});

	const data = await handleResponse<IGetBooksOutput>(response);
	return data;
}

/**
 * Get book by ID
 * GET /api/v1/books/:id
 */
export async function getBookById(id: string): Promise<IBook> {
	const url = `${API_URL}/api/v1/books/${id}`;

	const response = await fetch(url, {
		method: 'GET',
		headers: {
			'Content-Type': 'application/json',
		},
		credentials: 'include', // Include cookies for authentication
	});

	const data = await handleResponse<{ status: boolean; data: IBook }>(response);
	return data.data || (data as unknown as IBook);
}

