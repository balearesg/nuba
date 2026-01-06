/**
 * Browser API client for authentication
 * Makes requests to Next.js API routes which proxy to the backend
 */

import type { IUsers } from '../types';

// Types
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
	success?: boolean;
}

export interface UserMeResponse {
	user: IUsers;
	profiles?: unknown[];
	permissions?: string[];
	token?: string;
}

export interface ResetPasswordInput {
	token: string;
	password: string;
}

/**
 * Get token from localStorage
 */
function getToken(): string | null {
	if (typeof window === 'undefined') return null;
	return localStorage.getItem('nuba_token');
}

/**
 * Set token in localStorage
 */
function setToken(token: string, refreshToken?: string): void {
	if (typeof window === 'undefined') return;
	localStorage.setItem('nuba_token', token);
	if (refreshToken) {
		localStorage.setItem('nuba_refresh_token', refreshToken);
	}
}

/**
 * Clear tokens from localStorage
 */
function clearToken(): void {
	if (typeof window === 'undefined') return;
	localStorage.removeItem('nuba_token');
	localStorage.removeItem('nuba_refresh_token');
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
		const error = new Error(errorData.error?.message || errorData.message || 'Error en la solicitud');
		(error as any).statusCode = response.status;
		(error as any).code = errorData.error?.code || errorData.code;
		throw error;
	}

	const data = await response.json();
	return data.data || data;
}

/**
 * Login user
 */
export async function login(input: LoginInput): Promise<AuthResponse> {
	const response = await apiRequest<AuthResponse>('/api/auth/login', {
		method: 'POST',
		body: JSON.stringify(input),
	});

	if (response.token) {
		setToken(response.token, response.refreshToken);
	}

	return response;
}

/**
 * Register new user
 */
export async function register(input: RegisterInput): Promise<AuthResponse> {
	const response = await apiRequest<AuthResponse>('/api/auth/register', {
		method: 'POST',
		body: JSON.stringify(input),
	});

	if (response.token) {
		setToken(response.token, response.refreshToken);
	}

	return response;
}

/**
 * Get current user info
 */
export async function getUserMe(): Promise<UserMeResponse> {
	return apiRequest<UserMeResponse>('/api/auth/me');
}

/**
 * Reset password
 */
export async function resetPassword(input: ResetPasswordInput): Promise<{ success: boolean; message?: string }> {
	return apiRequest<{ success: boolean; message?: string }>('/api/auth/reset-password', {
		method: 'POST',
		body: JSON.stringify(input),
	});
}

/**
 * Logout user
 */
export async function logout(): Promise<void> {
	try {
		await apiRequest('/api/auth/logout', {
			method: 'POST',
		});
	} finally {
		clearToken();
	}
}

