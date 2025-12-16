/**
 * Browser-side Auth API Client
 * 
 * This module provides functions for authentication from client components.
 * It makes requests to Next.js API routes which then proxy to the backend.
 */

import type { IUsers } from '@balearesg/jad-shared';

// Types for auth API
export interface LoginInput {
	email: string;
	password: string;
	notificationsToken?: string;
}

export interface RegisterInput {
	email: string;
	name: string;
	password: string;
	lastNames?: string;
	active?: boolean;
	notificationsToken?: string;
}

export interface AuthResponse {
	user: IUsers;
	token: string;
	refreshToken?: string;
}

export interface UserMeResponse {
	user: IUsers;
	profiles?: unknown[];
	permissions?: string[];
	token?: string;
}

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
 * Login user
 * POST /api/auth/login
 */
export async function login(input: LoginInput): Promise<AuthResponse> {
	const response = await fetch('/api/auth/login', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(input),
		credentials: 'include', // Include cookies
	});

	const data = await handleResponse<AuthResponse>(response);
	return data;
}

/**
 * Register new user
 * POST /api/auth/register
 */
export async function register(input: RegisterInput): Promise<AuthResponse> {
	const response = await fetch('/api/auth/register', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(input),
		credentials: 'include', // Include cookies
	});

	const data = await handleResponse<AuthResponse>(response);
	return data;
}

/**
 * Get current user info
 * GET /api/auth/me
 */
export async function getUserMe(): Promise<UserMeResponse> {
	const response = await fetch('/api/auth/me', {
		method: 'GET',
		headers: {
			'Content-Type': 'application/json',
		},
		credentials: 'include', // Include cookies
	});

	const data = await handleResponse<UserMeResponse>(response);
	return data;
}

/**
 * Logout user
 * POST /api/auth/logout
 */
export async function logout(): Promise<void> {
	const response = await fetch('/api/auth/logout', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		credentials: 'include', // Include cookies
	});

	if (!response.ok) {
		const error = await response.json().catch(() => ({}));
		throw new ApiError(
			error.error?.message || 'Logout failed',
			response.status,
			error.error?.code
		);
	}
}

