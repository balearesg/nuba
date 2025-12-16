/**
 * Browser-side User Books API Client
 * 
 * This module provides functions for user-books operations from client components.
 * It makes requests to Next.js API routes which then proxy to the backend.
 */

import type {
	ICreateUserBookInput,
	ICreateUserBookOutput,
	IGetAllUserBooksInput,
	IGetAllUserBooksOutput,
	IGetUserBookByIdOutput,
	IUserBook,
	IUserBooksFilters,
} from '@nuba/shared';

// Re-export input types for convenience
export type { ICreateUserBookInput as CreateUserBookInput };

// Type for getAllUserBooks params (can include filters)
export type GetAllUserBooksParams = IGetAllUserBooksInput;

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
 * Get all user books
 * GET /api/user-books
 */
export async function getAllUserBooks(
	params?: GetAllUserBooksParams
): Promise<IGetAllUserBooksOutput | IUserBook[]> {
	const queryParams = new URLSearchParams();
	
	if (params) {
		Object.entries(params).forEach(([key, value]) => {
			if (value !== undefined && value !== null) {
				if (Array.isArray(value)) {
					value.forEach((v) => queryParams.append(key, String(v)));
				} else {
					queryParams.set(key, String(value));
				}
			}
		});
	}

	const queryString = queryParams.toString();
	const url = `/api/user-books${queryString ? `?${queryString}` : ''}`;

	const response = await fetch(url, {
		method: 'GET',
		headers: {
			'Content-Type': 'application/json',
		},
		credentials: 'include', // Include cookies
	});

	const data = await handleResponse<IGetAllUserBooksOutput>(response);
	return data;
}

/**
 * Get user book by ID
 * GET /api/user-books/user-book/:id
 */
export async function getUserBookById(id: string): Promise<IGetUserBookByIdOutput> {
	const response = await fetch(`/api/user-books/user-book/${id}`, {
		method: 'GET',
		headers: {
			'Content-Type': 'application/json',
		},
		credentials: 'include', // Include cookies
	});

	const data = await handleResponse<IGetUserBookByIdOutput>(response);
	return data;
}

/**
 * Create user book (activate code)
 * POST /api/user-books
 */
export async function createUserBook(
	input: ICreateUserBookInput
): Promise<ICreateUserBookOutput> {
	const response = await fetch('/api/user-books', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(input),
		credentials: 'include', // Include cookies
	});

	const data = await handleResponse<ICreateUserBookOutput>(response);
	return data;
}

