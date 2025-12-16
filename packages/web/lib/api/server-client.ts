/**
 * Server-side API Client
 * 
 * This module provides functions for making API requests from server components
 * and server actions. It handles authentication via cookies and provides
 * type-safe request/response handling.
 */

import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://nuba-api-dev-897772267389.us-central1.run.app';

/**
 * Custom error class for API errors
 */
export class ApiError extends Error {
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
 * Get authentication token from cookies (server-side only)
 */
async function getToken(): Promise<string | null> {
	const jar = await cookies();
	return jar.get('nuba_token')?.value || null;
}

/**
 * Response handler that checks for errors and throws ApiError if needed
 */
async function handleResponse<T>(response: Response): Promise<T> {
	const contentType = response.headers.get('content-type') || '';
	const responseText = await response.text();
	
	// Check if response is HTML (usually means 404 or error page)
	if (contentType.includes('text/html') || responseText.trim().startsWith('<!DOCTYPE') || responseText.trim().startsWith('<html')) {
		const statusText = response.status === 404 
			? 'Endpoint no encontrado. Verifica que el backend esté corriendo y el endpoint sea correcto.'
			: `El servidor devolvió HTML en lugar de JSON (${response.status} ${response.statusText})`;
		throw new ApiError(
			statusText,
			response.status,
			'HTML_RESPONSE',
			{ url: response.url, contentType }
		);
	}
	
	// Handle empty responses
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
			response.status,
			'INVALID_JSON'
		);
	}

	// Check if response indicates an error (even if status is 200)
	if (!response.ok || (data.success === false)) {
		// Handle error format from backend
		if (data.error) {
			throw new ApiError(
				data.error.message || 'Request failed',
				data.error.statusCode || response.status,
				data.error.code || 'UNKNOWN_ERROR',
				data.error.details
			);
		}
		
		// Fallback for non-standard error formats
		throw new ApiError(
			data.message || 'Request failed',
			response.status,
			data.code || 'UNKNOWN_ERROR',
			data.details
		);
	}

	return data;
}

/**
 * Make an authenticated request to the backend API from the server
 * 
 * @param endpoint - API endpoint path (e.g., '/api/v1/auth/user/me')
 * @param options - Fetch options (method, body, etc.)
 * @returns Promise with the response data
 */
export async function serverRequest<T = unknown>(
	endpoint: string,
	options: RequestInit = {}
): Promise<T> {
	const token = await getToken();
	
	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
		...(options.headers as Record<string, string> || {}),
	};

	if (token) {
		headers['Authorization'] = `Bearer ${token}`;
	}

	const url = endpoint.startsWith('http') 
		? endpoint 
		: `${API_URL}${endpoint}`;

	const response = await fetch(url, {
		...options,
		headers,
	});

	return handleResponse<T>(response);
}

