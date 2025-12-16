import { cookies } from 'next/headers';
import { ApiError } from './api/server-client';

const TOKEN_COOKIE = 'nuba_token';

export interface Session {
	userId: string;
	email: string;
	name: string;
}

const EXTERNAL_API_URL =
	process.env.EXTERNAL_API_URL ||
	'https://nuba-api-dev-897772267389.us-central1.run.app';

const EXTERNAL_API_TOKEN = process.env.EXTERNAL_API_TOKEN;

/**
 * Get current session from JWT token
 * Validates token and returns user info
 */
export async function getSession(): Promise<Session | null> {
	const jar = await cookies();
	const token = jar.get(TOKEN_COOKIE)?.value;
	
	if (!token) {
		return null;
	}

	try {
		// Get user info from backend using the user's token
		// We need to use both EXTERNAL_API_TOKEN (for system auth) and the user token
		const url = `${EXTERNAL_API_URL}/api/v1/auth/user/me`;
		const headers: Record<string, string> = {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${token}`, // Use user's token, not system token
		};

		// If EXTERNAL_API_TOKEN is configured, add it as a secondary header
		// Some backends might require both tokens
		if (EXTERNAL_API_TOKEN) {
			headers['X-System-Token'] = EXTERNAL_API_TOKEN;
		}

		const response = await fetch(url, {
			method: 'GET',
			headers,
		});

		if (!response.ok) {
			// Token is invalid or expired
			await clearSession();
			return null;
		}

		const data = await response.json();
		const userData = data.data || data;

		return {
			userId: userData.user?.id || userData.id,
			email: userData.user?.email || userData.email || '',
			name: userData.user?.names || userData.names || '',
		};
	} catch (error) {
		// Token is invalid or expired
		// Clear invalid token
		await clearSession();
		return null;
	}
}

/**
 * Set session by storing JWT token
 * Note: This is typically called after login/register
 */
export async function setSession(token: string) {
	const jar = await cookies();
	jar.set(TOKEN_COOKIE, token, {
		httpOnly: true,
		path: '/',
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production',
	});
}

/**
 * Clear session by removing token
 */
export async function clearSession() {
	const jar = await cookies();
	jar.delete(TOKEN_COOKIE);
	jar.delete('nuba_refresh_token');
}


