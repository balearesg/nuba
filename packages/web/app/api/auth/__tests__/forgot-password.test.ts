/**
 * Tests para API Route: POST /api/auth/forgot-password
 */

import { POST } from '../forgot-password/route';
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

describe('POST /api/auth/forgot-password', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('debe enviar solicitud de recuperación correctamente', async () => {
		mockServerRequest.mockResolvedValue({});

		const request = new NextRequest('http://localhost:3000/api/auth/forgot-password', {
			method: 'POST',
			body: JSON.stringify({
				email: 'test@example.com',
			}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(mockServerRequest).toHaveBeenCalledWith('/api/v1/auth/forgot-password', {
			method: 'POST',
			body: JSON.stringify({
				email: 'test@example.com',
			}),
		});
		expect(response.status).toBe(200);
		expect(data.success).toBe(true);
	});

	it('debe manejar errores', async () => {
		const error = new ApiError('Email no encontrado', 404, 'EMAIL_NOT_FOUND');
		mockServerRequest.mockRejectedValue(error);

		const request = new NextRequest('http://localhost:3000/api/auth/forgot-password', {
			method: 'POST',
			body: JSON.stringify({
				email: 'notfound@example.com',
			}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(response.status).toBe(404);
		expect(data.success).toBe(false);
		expect(data.error.message).toBe('Email no encontrado');
	});
});

