/**
 * Tests para API Route: POST /api/auth/login
 */

import { POST } from '../login/route';
import { serverRequest, ApiError } from '@/lib/api/server-client';
import { NextRequest } from 'next/server';

jest.mock('@/lib/api/server-client', () => ({
	serverRequest: jest.fn(),
	ApiError: class ApiError extends Error {
		constructor(
			public message: string,
			public statusCode: number,
			public code?: string,
			public details?: unknown
		) {
			super(message);
			this.name = 'ApiError';
		}
	},
}));

const mockServerRequest = serverRequest as jest.MockedFunction<typeof serverRequest>;

describe('POST /api/auth/login', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('debe iniciar sesión correctamente', async () => {
		const mockResponse = {
			user: {
				id: '1',
				email: 'test@example.com',
				names: 'Test',
				lastNames: 'User',
			},
			token: 'mock-jwt-token',
		};

		mockServerRequest.mockResolvedValue(mockResponse);

		const request = new NextRequest('http://localhost:3000/api/auth/login', {
			method: 'POST',
			body: JSON.stringify({
				email: 'test@example.com',
				password: 'password123',
			}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(mockServerRequest).toHaveBeenCalledWith('/api/v1/auth/login', {
			method: 'POST',
			body: JSON.stringify({
				email: 'test@example.com',
				password: 'password123',
			}),
		});
		expect(response.status).toBe(200);
		expect(data).toEqual(mockResponse);
	});

	it('debe manejar errores de autenticación', async () => {
		const error = new ApiError('Credenciales inválidas', 401, 'INVALID_CREDENTIALS');
		mockServerRequest.mockRejectedValue(error);

		const request = new NextRequest('http://localhost:3000/api/auth/login', {
			method: 'POST',
			body: JSON.stringify({
				email: 'test@example.com',
				password: 'wrong',
			}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(response.status).toBe(401);
		expect(data.success).toBe(false);
		expect(data.error.message).toBe('Credenciales inválidas');
		expect(data.error.code).toBe('INVALID_CREDENTIALS');
	});

	it('debe manejar errores desconocidos', async () => {
		const error = new Error('Error desconocido');
		mockServerRequest.mockRejectedValue(error);

		const request = new NextRequest('http://localhost:3000/api/auth/login', {
			method: 'POST',
			body: JSON.stringify({
				email: 'test@example.com',
				password: 'password123',
			}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(response.status).toBe(500);
		expect(data.success).toBe(false);
		expect(data.error.message).toBe('Error desconocido');
	});
});

