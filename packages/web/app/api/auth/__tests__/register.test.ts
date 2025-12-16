/**
 * Tests para API Route: POST /api/auth/register
 */

import { POST } from '../register/route';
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

describe('POST /api/auth/register', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('debe registrar un nuevo usuario correctamente', async () => {
		const mockResponse = {
			user: {
				id: '1',
				email: 'new@example.com',
				names: 'New',
				lastNames: 'User',
			},
			token: 'mock-jwt-token',
		};

		mockServerRequest.mockResolvedValue(mockResponse);

		const request = new NextRequest('http://localhost:3000/api/auth/register', {
			method: 'POST',
			body: JSON.stringify({
				email: 'new@example.com',
				password: 'password123',
				name: 'New',
				lastNames: 'User',
			}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(mockServerRequest).toHaveBeenCalledWith('/api/v1/auth/register', {
			method: 'POST',
			body: JSON.stringify({
				email: 'new@example.com',
				password: 'password123',
				name: 'New',
				lastNames: 'User',
			}),
		});
		expect(response.status).toBe(200);
		expect(data).toEqual(mockResponse);
	});

	it('debe manejar errores de registro', async () => {
		const error = new ApiError('El email ya está registrado', 400, 'EMAIL_EXISTS');
		mockServerRequest.mockRejectedValue(error);

		const request = new NextRequest('http://localhost:3000/api/auth/register', {
			method: 'POST',
			body: JSON.stringify({
				email: 'existing@example.com',
				password: 'password123',
				name: 'Existing',
				lastNames: 'User',
			}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(response.status).toBe(400);
		expect(data.success).toBe(false);
		expect(data.error.message).toBe('El email ya está registrado');
	});
});

