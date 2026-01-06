/**
 * useAuth Hook
 * Hook for authentication state management
 */

'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import type {
	AuthResponse,
	LoginInput,
	RegisterInput,
	UserMeResponse,
} from '../lib/api/auth-browser';
import {
	getUserMe,
	login as loginApi,
	logout as logoutApi,
	register as registerApi,
} from '../lib/api/auth-browser';
import type { IUsers } from '../lib/types';

export interface AuthState {
	user: IUsers | null;
	loading: boolean;
	error: string | null;
	isAuthenticated: boolean;
}

export interface AuthActions {
	login: (input: LoginInput) => Promise<{ success: boolean; error?: string }>;
	register: (
		input: RegisterInput
	) => Promise<{ success: boolean; error?: string }>;
	logout: () => Promise<void>;
	refreshSession: () => Promise<void>;
}

export function useAuth(): AuthState & AuthActions {
	const [user, setUser] = useState<IUsers | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const router = useRouter();
	const pathname = usePathname();
	const hasRefreshedRef = useRef(false);

	// Check if current route is public
	const isPublicRoute = useCallback(() => {
		const publicRoutes = ['/auth', '/', '/reset-password', '/verify-email'];
		return publicRoutes.some(
			(route) => pathname === route || pathname?.startsWith(`${route}/`)
		);
	}, [pathname]);

	// Track when login was successful to prevent immediate refresh
	const loginJustCompletedRef = useRef(false);

	const refreshSession = useCallback(
		async (skipIfUserExists = false) => {
			// Don't try to refresh on public routes
			if (isPublicRoute()) {
				setUser(null);
				setLoading(false);
				hasRefreshedRef.current = false;
				loginJustCompletedRef.current = false;
				return;
			}

			// If login just completed, skip refresh completely
			// This prevents immediate refresh after successful login
			if (loginJustCompletedRef.current) {
				setLoading(false);
				return;
			}

			// If we already have a user and skipIfUserExists is true, don't refresh
			// This prevents unnecessary calls after successful login
			if (skipIfUserExists && user) {
				setLoading(false);
				return;
			}

			// Prevent multiple simultaneous refresh attempts
			if (hasRefreshedRef.current) {
				return;
			}

			try {
				hasRefreshedRef.current = true;
				setLoading(true);
				setError(null);
				const userData: UserMeResponse = await getUserMe();
				if (userData.user) {
					setUser(userData.user);
				} else {
					// Only clear user if we don't already have one
					// This prevents clearing user after successful login
					if (!user) {
						setUser(null);
					}
				}
			} catch (err) {
				// NEVER clear user if we already have one (to avoid clearing after successful login)
				// Only clear if we don't have a user yet
				if (!user) {
					setUser(null);
				}
				// Don't set error on public routes or if it's a session expired error
				const errorMessage =
					err instanceof Error
						? err.message
						: 'Error al obtener la sesión';
				if (
					!errorMessage.includes('Sesión expirada') &&
					!errorMessage.includes('Session expired') &&
					!isPublicRoute()
				) {
					setError(errorMessage);
				}
			} finally {
				setLoading(false);
				// Reset the flag after a delay to allow retries if needed
				setTimeout(() => {
					hasRefreshedRef.current = false;
				}, 1000);
			}
		},
		[isPublicRoute, user]
	);

	useEffect(() => {
		// If login just completed, don't refresh for a while
		// This prevents immediate refreshSession call after successful login
		if (loginJustCompletedRef.current) {
			setLoading(false);
			// Clear the flag after 10 seconds to allow normal refresh behavior
			setTimeout(() => {
				loginJustCompletedRef.current = false;
			}, 10000);
			return;
		}

		// If we have a user, don't refresh unnecessarily
		// This prevents refreshSession from running when we already have user data
		if (user) {
			hasRefreshedRef.current = true;
			setLoading(false);
			return;
		}

		// Only refresh if we don't have a user and we're not on a public route
		// This ensures we check authentication status when needed
		if (!isPublicRoute()) {
			hasRefreshedRef.current = false;
			refreshSession(false);
		} else {
			setLoading(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [pathname]);

	const login = useCallback(async (input: LoginInput) => {
		try {
			setLoading(true);
			setError(null);
			const response: AuthResponse = await loginApi(input);

			// Validate response has user data
			if (!response || !response.user) {
				throw new Error('Respuesta inválida del servidor');
			}

			// Set user immediately after successful login
			setUser(response.user);
			// Mark as refreshed to prevent immediate refreshSession call
			hasRefreshedRef.current = true;
			// Mark that login just completed to prevent refresh for a while
			loginJustCompletedRef.current = true;
			// Wait a bit longer for cookies to be set by the backend before redirecting
			// This ensures cookies are available when navigating to dashboard
			await new Promise((resolve) => setTimeout(resolve, 1000));
			return { success: true };
		} catch (err) {
			const errorMessage =
				err instanceof Error ? err.message : 'Error al iniciar sesión';
			setError(errorMessage);
			// Reset flags on error
			loginJustCompletedRef.current = false;
			hasRefreshedRef.current = false;
			return { success: false, error: errorMessage };
		} finally {
			setLoading(false);
		}
	}, []);

	const register = useCallback(async (input: RegisterInput) => {
		try {
			setLoading(true);
			setError(null);
			const response: AuthResponse = await registerApi(input);

			// Validate response has user data
			if (!response || !response.user) {
				throw new Error('Respuesta inválida del servidor');
			}

			// Set user immediately after successful registration
			setUser(response.user);
			// Mark as refreshed to prevent immediate refreshSession call
			hasRefreshedRef.current = true;
			// Mark that login just completed to prevent refresh for a while
			loginJustCompletedRef.current = true;
			// Wait a bit for cookies to be set by the backend before redirecting
			await new Promise((resolve) => setTimeout(resolve, 500));
			return { success: true };
		} catch (err) {
			const errorMessage =
				err instanceof Error ? err.message : 'Error al registrarse';
			setError(errorMessage);
			return { success: false, error: errorMessage };
		} finally {
			setLoading(false);
		}
	}, []);

	const logout = useCallback(async () => {
		try {
			setLoading(true);
			setError(null);
			await logoutApi();
			setUser(null);
			router.push('/');
			router.refresh();
		} catch (err) {
			const errorMessage =
				err instanceof Error ? err.message : 'Error al cerrar sesión';
			setError(errorMessage);
		} finally {
			setLoading(false);
		}
	}, [router]);

	return {
		user,
		loading,
		error,
		isAuthenticated: !!user,
		login,
		register,
		logout,
		refreshSession,
	};
}
