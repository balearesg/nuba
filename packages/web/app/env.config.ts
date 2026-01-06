/**
 * Centralized Environment Configuration
 * 
 * This file centralizes all environment variable access across the application.
 * All process.env calls should be replaced with imports from this file.
 * 
 * Usage:
 *   import { env } from '@/app/env.config';
 *   const apiUrl = env.EXTERNAL_API_URL;
 */

/**
 * Get the appropriate API URL based on environment
 * In Docker, replace localhost/api.localhost with internal service names
 */
function getExternalApiUrl(): string {
	let apiUrl = process.env.EXTERNAL_API_URL;
	
	// If no explicit URL, use default
	if (!apiUrl) {
		apiUrl = 'http://localhost:5001';
	}
	
	// If running in Docker, replace localhost/api.localhost with internal service names
	if (
		process.env.DOCKER === 'true' ||
		process.env.DOCKER_CONTAINER ||
		process.env.COMPOSE_PROJECT_NAME
	) {
		// Replace api.localhost or localhost with direct backend service name
		// Use HTTP for internal communication (no SSL needed between containers)
		if (apiUrl.includes('api.localhost') || apiUrl.includes('localhost')) {
			// Always use direct backend connection for internal Docker communication
			// Extract the path from the original URL
			const urlObj = new URL(apiUrl);
			const path = urlObj.pathname + urlObj.search;
			apiUrl = `http://jad-backend:8080${path}`;
		}
	}
	
	// Normalize URL: always remove trailing slash to avoid double slashes when concatenating paths
	// This ensures clean URL construction: baseUrl + '/api/v1/...'
	apiUrl = apiUrl.replace(/\/+$/, '');
	
	return apiUrl;
}

/**
 * Environment configuration object
 * Contains all environment variables with their default values
 */
export const env = {
	// Server-side environment variables
	/**
	 * External API URL for server-side requests
	 * Used by server components and API routes
	 * Automatically uses internal Docker service name when running in Docker
	 */
	EXTERNAL_API_URL: getExternalApiUrl(),

	/**
	 * External API token for system authentication
	 * Used for BFF (Backend for Frontend) pattern authentication
	 */
	EXTERNAL_API_TOKEN: process.env.EXTERNAL_API_TOKEN || '',

	// Client-side environment variables (NEXT_PUBLIC_*)
	/**
	 * Public API URL for client-side requests
	 * This is exposed to the browser, so it should point to Next.js API routes
	 * Note: URL transformation for Docker happens in customFetch helper
	 */
	NEXT_PUBLIC_API_URL:
		process.env.NEXT_PUBLIC_API_URL ||
		'http://localhost:5001',

	/**
	 * Base URL of the frontend application
	 * Used for generating absolute URLs (emails, redirects, etc.)
	 */
	NEXT_PUBLIC_BASE_URL:
		process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',

	// Runtime environment
	/**
	 * Node environment (development, production, test)
	 */
	NODE_ENV: process.env.NODE_ENV || 'development',

	// Computed properties
	/**
	 * Whether the application is running in production
	 */
	get isProduction(): boolean {
		return this.NODE_ENV === 'production';
	},

	/**
	 * Whether the application is running in development
	 */
	get isDevelopment(): boolean {
		return this.NODE_ENV === 'development';
	},

	/**
	 * Whether the application is running in test
	 */
	get isTest(): boolean {
		return this.NODE_ENV === 'test';
	},
} as const;

/**
 * Type-safe environment configuration
 */
export type EnvConfig = typeof env;

/**
 * Validate required environment variables
 * Throws an error if critical variables are missing
 */
export function validateEnv(): void {
	const requiredVars: Array<keyof typeof env> = ['EXTERNAL_API_TOKEN'];

	for (const varName of requiredVars) {
		const value = env[varName];
		if (!value || (typeof value === 'string' && value.trim() === '')) {
			throw new Error(
				`Missing required environment variable: ${varName}`
			);
		}
	}
}

