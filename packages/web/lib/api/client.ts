/**
 * API Client for Backend Integration
 * 
 * This client handles all communication with the JAdmin backend API.
 * It includes authentication, error handling, and type-safe requests.
 */

import type { IUsers } from '@balearesg/jad-shared';
import type {
	ICreateCodeInput,
	ICreateCodeOutput,
	IGetAllCodesInput,
	IGetAllCodesOutput,
	IGetCodeByIdOutput,
	ICreateUserBookInput,
	ICreateUserBookOutput,
	IGetAllUserBooksInput,
	IGetAllUserBooksOutput,
	IGetUserBookByIdOutput,
	IGetBooksQueryParams,
	IGetBooksOutput,
	IBook,
} from '@nuba/shared';

// Auth types based on backend documentation
interface IAuth {
	user: IUsers;
	token: string;
	refreshToken: string;
}

interface ILoginInput {
	email: string;
	password: string;
	notificationsToken?: string;
}

interface IRegisterInput {
	email: string;
	name: string;
	password: string;
	lastNames?: string;
	active?: boolean;
	notificationsToken?: string;
}

interface IForgotPasswordInput {
	email: string;
}

interface IResetPasswordInput {
	token: string;
	password: string;
}

interface IChangePasswordInput {
	currentPassword: string;
	newPassword: string;
}

interface IUserMeResponse {
	user: IUsers;
	profiles?: unknown[];
	permissions?: string[];
	token?: string;
}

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
 * Response handler that checks for errors and throws ApiError if needed
 * According to backend docs, responses follow this format:
 * - Success: { success: true, data: {...} }
 * - Error: { success: false, error: { message, code, statusCode, details? } }
 */
async function handleResponse<T>(response: Response): Promise<T> {
	const responseText = await response.text();
	console.log('[API Client] Response status:', response.status, response.statusText);
	console.log('[API Client] Response body:', responseText);
	console.log('[API Client] Response URL:', response.url);
	
	// Handle 404 specifically - endpoint not found
	if (response.status === 404) {
		const errorMessage = responseText.trim() 
			? `Endpoint not found: ${response.url}. ${responseText}`
			: `Endpoint not found: ${response.url}. Make sure the backend is running and the endpoint exists.`;
		
		console.error('[API Client] 404 Error:', errorMessage);
		throw new ApiError(
			errorMessage,
			404,
			'ENDPOINT_NOT_FOUND',
			{ url: response.url, status: 404 }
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
		console.error('[API Client] Failed to parse response as JSON:', e);
		console.error('[API Client] Response text was:', responseText);
		throw new ApiError(
			`Invalid JSON response from server: ${responseText.substring(0, 100)}`,
			response.status
		);
	}

	// Check if response indicates an error (even if status is 200)
	if (!response.ok || (data.success === false)) {
		console.error('[API Client] Error response:', {
			status: response.status,
			success: data.success,
			error: data.error,
			fullData: data
		});
		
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

	console.log('[API Client] Success response:', { success: data.success, hasData: !!data.data });
	return data;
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
 * Get authentication token from cookies (server-side only)
 * Note: This function should only be called server-side
 */
async function getToken(): Promise<string | null> {
	if (typeof window !== 'undefined') {
		// Client-side: tokens are managed by lib/auth.ts
		return null;
	}
	
	// Server-side: get from cookies
	const { cookies } = await import('next/headers');
	const jar = await cookies();
	return jar.get('nuba_token')?.value || null;
}

/**
 * Set authentication token in cookies (server-side only)
 * Note: This function should only be called server-side
 * For client-side, use lib/auth.ts setSession
 */
async function setToken(token: string, refreshToken?: string): Promise<void> {
	if (typeof window !== 'undefined') {
		// Client-side: tokens are managed by lib/auth.ts
		return;
	}
	
	// Server-side: set in cookies
	const { cookies } = await import('next/headers');
	const jar = await cookies();
	jar.set('nuba_token', token, {
		httpOnly: true,
		path: '/',
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production',
	});
	if (refreshToken) {
		jar.set('nuba_refresh_token', refreshToken, {
			httpOnly: true,
			path: '/',
			sameSite: 'lax',
			secure: process.env.NODE_ENV === 'production',
		});
	}
}

/**
 * Clear authentication tokens (server-side only)
 */
async function clearToken(): Promise<void> {
	if (typeof window !== 'undefined') {
		// Client-side: tokens are managed by lib/auth.ts
		return;
	}
	
	// Server-side: clear cookies
	const { cookies } = await import('next/headers');
	const jar = await cookies();
	jar.delete('nuba_token');
	jar.delete('nuba_refresh_token');
}

/**
 * Get headers for authenticated requests
 */
async function getAuthHeaders(): Promise<HeadersInit> {
	const token = await getToken();
	const headers: HeadersInit = {
		'Content-Type': 'application/json',
	};

	if (token) {
		headers['Authorization'] = `Bearer ${token}`;
	}

	return headers;
}

/**
 * API Client class
 */
export class ApiClient {
	private baseUrl: string;

	constructor(baseUrl: string = API_URL) {
		this.baseUrl = baseUrl;
	}

	// ==================== AUTH ENDPOINTS ====================

	/**
	 * Register a new user
	 * POST /api/v1/auth/register
	 */
	async register(input: IRegisterInput): Promise<IAuth> {
		const response = await fetch(`${this.baseUrl}/api/v1/auth/register`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(input),
		});

		const data = await handleResponse<{ success: boolean; data: IAuth }>(response);
		
		// Store tokens
		await setToken(data.data.token, data.data.refreshToken);

		return data.data;
	}

	/**
	 * Login user
	 * POST /api/v1/auth/login
	 */
	async login(input: ILoginInput): Promise<IAuth> {
		console.log('[API Client] Login request:', { 
			url: `${this.baseUrl}/api/v1/auth/login`, 
			input: { ...input, password: '***' } 
		});
		
		const response = await fetch(`${this.baseUrl}/api/v1/auth/login`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(input),
		});

		const data = await handleResponse<{ success: boolean; data: IAuth }>(response);
		
		console.log('[API Client] Login success:', { 
			success: data.success, 
			hasToken: !!data.data?.token,
			hasUser: !!data.data?.user,
			userId: data.data?.user?.id 
		});
		
		// Store tokens
		if (data.data?.token) {
			await setToken(data.data.token, data.data.refreshToken);
		}

		return data.data;
	}

	/**
	 * Get current user info
	 * GET /api/v1/auth/user/me
	 */
	async getMe(): Promise<IUserMeResponse> {
		const headers = await getAuthHeaders();
		const response = await fetch(`${this.baseUrl}/api/v1/auth/user/me`, {
			headers,
		});

		const data = await handleResponse<{ success: boolean; data: IUserMeResponse }>(response);
		return data.data;
	}

	/**
	 * Refresh access token
	 * POST /api/v1/auth/refresh
	 */
	async refreshToken(refreshToken: string): Promise<{ token: string; refreshToken: string }> {
		const response = await fetch(`${this.baseUrl}/api/v1/auth/refresh`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ refreshToken }),
		});

		const data = await handleResponse<{ success: boolean; data: { token: string; refreshToken: string } }>(response);
		
		// Update tokens
		await setToken(data.data.token, data.data.refreshToken);

		return data.data;
	}

	/**
	 * Forgot password
	 * POST /api/v1/auth/forgot-password
	 */
	async forgotPassword(input: IForgotPasswordInput): Promise<{ success: boolean; message: string }> {
		const response = await fetch(`${this.baseUrl}/api/v1/auth/forgot-password`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(input),
		});

		return handleResponse(response);
	}

	/**
	 * Reset password
	 * POST /api/v1/auth/reset-password
	 */
	async resetPassword(input: IResetPasswordInput): Promise<{ success: boolean; message: string }> {
		const response = await fetch(`${this.baseUrl}/api/v1/auth/reset-password`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(input),
		});

		return handleResponse(response);
	}

	/**
	 * Change password
	 * POST /api/v1/auth/change-password
	 */
	async changePassword(input: IChangePasswordInput): Promise<{ success: boolean; message: string }> {
		const headers = await getAuthHeaders();
		const response = await fetch(`${this.baseUrl}/api/v1/auth/change-password`, {
			method: 'POST',
			headers,
			body: JSON.stringify(input),
		});

		return handleResponse(response);
	}

	/**
	 * Logout (clear tokens)
	 */
	async logout(): Promise<void> {
		await clearToken();
	}

	// ==================== CODES ENDPOINTS ====================

	/**
	 * Get all codes
	 * GET /api/v1/codes
	 */
	async getAllCodes(input?: IGetAllCodesInput): Promise<IGetAllCodesOutput> {
		const headers = await getAuthHeaders();
		const queryString = input ? `?${buildQueryParams(input as Record<string, unknown>)}` : '';
		const response = await fetch(`${this.baseUrl}/api/v1/codes${queryString}`, {
			headers,
		});

		return handleResponse(response);
	}

	/**
	 * Get code by ID
	 * GET /api/v1/codes/:id
	 */
	async getCodeById(id: string): Promise<IGetCodeByIdOutput> {
		const headers = await getAuthHeaders();
		const response = await fetch(`${this.baseUrl}/api/v1/codes/${id}`, {
			headers,
		});

		return handleResponse(response);
	}

	/**
	 * Create code
	 * POST /api/v1/codes
	 */
	async createCode(input: ICreateCodeInput): Promise<ICreateCodeOutput> {
		const headers = await getAuthHeaders();
		const response = await fetch(`${this.baseUrl}/api/v1/codes`, {
			method: 'POST',
			headers,
			body: JSON.stringify(input),
		});

		return handleResponse(response);
	}

	// ==================== USER-BOOKS ENDPOINTS ====================

	/**
	 * Get all user books
	 * GET /api/v1/user-books
	 */
	async getAllUserBooks(input?: IGetAllUserBooksInput): Promise<IGetAllUserBooksOutput> {
		const headers = await getAuthHeaders();
		const queryString = input ? `?${buildQueryParams(input as Record<string, unknown>)}` : '';
		const response = await fetch(`${this.baseUrl}/api/v1/user-books${queryString}`, {
			headers,
		});

		return handleResponse(response);
	}

	/**
	 * Get user book by ID
	 * GET /api/v1/user-books/:id
	 */
	async getUserBookById(id: string): Promise<IGetUserBookByIdOutput> {
		const headers = await getAuthHeaders();
		const response = await fetch(`${this.baseUrl}/api/v1/user-books/${id}`, {
			headers,
		});

		return handleResponse(response);
	}

	/**
	 * Create user book (activate code)
	 * POST /api/v1/user-books
	 */
	async createUserBook(input: ICreateUserBookInput): Promise<ICreateUserBookOutput> {
		const headers = await getAuthHeaders();
		const response = await fetch(`${this.baseUrl}/api/v1/user-books`, {
			method: 'POST',
			headers,
			body: JSON.stringify(input),
		});

		return handleResponse(response);
	}

	// ==================== BOOKS ENDPOINTS ====================

	/**
	 * Get all books
	 * GET /api/v1/books
	 */
	async getAllBooks(input?: IGetBooksQueryParams): Promise<IGetBooksOutput> {
		const headers = await getAuthHeaders();
		const queryString = input ? `?${buildQueryParams(input as Record<string, unknown>)}` : '';
		const response = await fetch(`${this.baseUrl}/api/v1/books${queryString}`, {
			headers,
		});

		return handleResponse(response);
	}

	/**
	 * Get book by ID
	 * GET /api/v1/books/:id
	 */
	async getBookById(id: string): Promise<{ status: boolean; data: IBook }> {
		const headers = await getAuthHeaders();
		const response = await fetch(`${this.baseUrl}/api/v1/books/${id}`, {
			headers,
		});

		return handleResponse(response);
	}
}

// Export singleton instance
export const apiClient = new ApiClient();
