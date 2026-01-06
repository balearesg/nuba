/**
 * Custom fetch helper that accepts self-signed certificates
 * 
 * This is needed for development environments where the backend uses
 * self-signed SSL certificates. In production, proper certificates should be used.
 */

import https from 'https';
import { URL } from 'url';

/**
 * Transform URL for Docker internal communication
 * Replaces localhost/api.localhost with internal Docker service names
 */
function transformUrlForDocker(url: string): string {
	console.log('[transformUrlForDocker] Checking URL transformation:', {
		url,
		isServerSide: typeof window === 'undefined',
		DOCKER: process.env.DOCKER,
		DOCKER_CONTAINER: process.env.DOCKER_CONTAINER,
		COMPOSE_PROJECT_NAME: process.env.COMPOSE_PROJECT_NAME,
		containsLocalhost: url.includes('api.localhost') || url.includes('localhost'),
	});

	// Only transform if running in Docker and URL contains localhost
	if (
		typeof window === 'undefined' && // Server-side only
		(process.env.DOCKER === 'true' ||
		 process.env.DOCKER_CONTAINER ||
		 process.env.COMPOSE_PROJECT_NAME) &&
		(url.includes('api.localhost') || url.includes('localhost'))
	) {
		try {
			const urlObj = new URL(url);
			const path = urlObj.pathname + urlObj.search;
			// Use direct backend connection for internal Docker communication
			const transformed = `http://jad-backend:8080${path}`;
			console.log('[transformUrlForDocker] ✅ URL transformed:', {
				original: url,
				transformed,
			});
			return transformed;
		} catch (error) {
			// If URL parsing fails, return original
			console.error('[transformUrlForDocker] ❌ URL parsing failed:', error);
			return url;
		}
	}
	
	console.log('[transformUrlForDocker] No transformation needed, returning original URL');
	return url;
}

/**
 * Custom fetch wrapper that accepts self-signed certificates
 * Uses Node's https module directly to support custom agents
 * 
 * @param url - The URL to fetch
 * @param options - Fetch options (method, headers, body, etc.)
 * @returns A Promise that resolves to a Response object
 */
export async function customFetch(url: string, options: RequestInit = {}): Promise<Response> {
	const originalUrl = url;
	console.log('[customFetch] Original URL:', originalUrl);
	
	// Transform URL for Docker internal communication if needed
	url = transformUrlForDocker(url);
	
	if (url !== originalUrl) {
		console.log('[customFetch] URL transformed for Docker:', {
			original: originalUrl,
			transformed: url,
		});
	}
	
	const urlObj = new URL(url);
	console.log('[customFetch] Parsed URL:', {
		protocol: urlObj.protocol,
		hostname: urlObj.hostname,
		port: urlObj.port,
		pathname: urlObj.pathname,
	});
	
	// For HTTPS requests, use Node's https module with custom agent
	if (urlObj.protocol === 'https:') {
		console.log('[customFetch] Using HTTPS with custom agent (self-signed certs allowed)');
		return new Promise((resolve, reject) => {
			const httpsAgent = new https.Agent({
				rejectUnauthorized: false, // Allow self-signed certificates
			});

			const requestOptions: https.RequestOptions = {
				hostname: urlObj.hostname,
				port: urlObj.port || 443,
				path: urlObj.pathname + urlObj.search,
				method: options.method || 'GET',
				agent: httpsAgent,
				headers: options.headers as Record<string, string>,
			};

			console.log('[customFetch] HTTPS request options:', {
				hostname: requestOptions.hostname,
				port: requestOptions.port,
				path: requestOptions.path,
				method: requestOptions.method,
				headersKeys: Object.keys(requestOptions.headers || {}),
			});

			const req = https.request(requestOptions, (res) => {
				console.log('[customFetch] HTTPS response received:', {
					statusCode: res.statusCode,
					statusMessage: res.statusMessage,
					headers: res.headers,
				});
				const chunks: Buffer[] = [];

				res.on('data', (chunk) => {
					chunks.push(chunk);
				});

				res.on('end', () => {
					const body = Buffer.concat(chunks);
					
					// Create a Response-like object
					const response = new Response(body, {
						status: res.statusCode || 200,
						statusText: res.statusMessage || 'OK',
						headers: res.headers as HeadersInit,
					});

					resolve(response);
				});
			});

			req.on('error', (error) => {
				const nodeError = error as NodeJS.ErrnoException;
				console.error('[customFetch] ❌ HTTPS request error:', {
					message: error.message,
					code: nodeError.code,
					errno: nodeError.errno,
					syscall: nodeError.syscall,
					hostname: requestOptions.hostname,
					port: requestOptions.port,
				});
				reject(error);
			});

			// Send request body if present
			if (options.body) {
				if (typeof options.body === 'string') {
					req.write(options.body);
					req.end();
				} else if (options.body instanceof Buffer) {
					req.write(options.body);
					req.end();
				} else if (options.body instanceof ReadableStream) {
					// Convert ReadableStream to buffer
					const reader = options.body.getReader();
					const pump = async () => {
						try {
							while (true) {
								const { done, value } = await reader.read();
								if (done) break;
								req.write(value);
							}
							req.end();
						} catch (error) {
							req.destroy();
							reject(error);
						}
					};
					pump();
					return; // Don't call req.end() here, it's called in pump
				} else {
					// For other types (FormData, Blob, etc.), convert to string
					req.write(String(options.body));
					req.end();
				}
			} else {
				req.end();
			}
		});
	}

	// For HTTP requests, use native fetch
	console.log('[customFetch] Using native fetch for HTTP request');
	return fetch(url, options).catch((error) => {
		console.error('[customFetch] ❌ Native fetch error:', {
			url,
			message: error.message,
			code: error.code,
			cause: error.cause,
		});
		throw error;
	});
}

