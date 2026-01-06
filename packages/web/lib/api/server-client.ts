/**
 * Server-side API client
 * Makes direct requests to the external backend API
 * Uses EXTERNAL_API_TOKEN for authentication
 */

import { env } from '@/app/env.config';
import { customFetch } from './fetch-helper';

const EXTERNAL_API_URL = env.EXTERNAL_API_URL;
const EXTERNAL_API_TOKEN = env.EXTERNAL_API_TOKEN;

/**
 * Custom error class for API errors
 */
export class ApiError extends Error {
	public originalResponse?: unknown;
	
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
 * Get authentication headers for server requests
 */
async function getAuthHeaders(userToken?: string | null): Promise<Record<string, string>> {
	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
	};

	// Add system token if configured
	if (EXTERNAL_API_TOKEN) {
		headers['X-System-Token'] = EXTERNAL_API_TOKEN;
	}

	// Add user token if provided (from cookies)
	// If no user token, use system token as Authorization for BFF pattern
	if (userToken) {
		headers['Authorization'] = `Bearer ${userToken}`;
	} else if (EXTERNAL_API_TOKEN) {
		// Use system token as Authorization when no user token is available
		// This allows BFF endpoints to authenticate when frontendUrl is provided
		headers['Authorization'] = `Bearer ${EXTERNAL_API_TOKEN}`;
	}

	return headers;
}

/**
 * Get user token from cookies
 */
async function getUserToken(): Promise<string | null> {
	const { cookies } = await import('next/headers');
	const jar = await cookies();
	return jar.get('nuba_token')?.value || null;
}

/**
 * Make server-side request to external API
 */
export async function serverRequest<T>(
	endpoint: string,
	options: RequestInit = {}
): Promise<T> {
	if (!EXTERNAL_API_TOKEN) {
		throw new ApiError(
			'EXTERNAL_API_TOKEN no está configurado',
			500,
			'CONFIG_ERROR'
		);
	}

	const userToken = await getUserToken();
	const headers = await getAuthHeaders(userToken);

	// Normalize URL to avoid double slashes
	const baseUrl = EXTERNAL_API_URL.replace(/\/+$/, ''); // Remove trailing slashes
	const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
	const url = `${baseUrl}${normalizedEndpoint}`;
	const response = await customFetch(url, {
		...options,
		headers: {
			...headers,
			...options.headers,
		},
	});

	if (!response.ok) {
		const errorData = await response.json().catch(() => ({}));
		const error = new ApiError(
			errorData.error?.message || errorData.message || 'Request failed',
			response.status,
			errorData.error?.code || errorData.code,
			errorData.error?.details || errorData.details
		);
		// Preserve the original response body for exact error forwarding
		error.originalResponse = errorData;
		throw error;
	}

	const data = await response.json();
	return data.data || data;
}

