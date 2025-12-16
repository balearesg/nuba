/**
 * Tests para API Route: POST /api/auth/reset-password
 */

import { POST } from '../reset-password/route';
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

describe('POST /api/auth/reset-password', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('debe resetear la contraseña correctamente', async () => {
		mockServerRequest.mockResolvedValue({});

		const request = new NextRequest('http://localhost:3000/api/auth/reset-password', {
			method: 'POST',
			body: JSON.stringify({
				token: 'reset-token',
				password: 'newpassword123',
			}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(mockServerRequest).toHaveBeenCalledWith('/api/v1/auth/reset-password', {
			method: 'POST',
			body: JSON.stringify({
				token: 'reset-token',
				password: 'newpassword123',
			}),
		});
		expect(response.status).toBe(200);
		expect(data.success).toBe(true);
	});

	it('debe manejar errores de token inválido', async () => {
		const error = new ApiError('Token inválido o expirado', 400, 'INVALID_TOKEN');
		mockServerRequest.mockRejectedValue(error);

		const request = new NextRequest('http://localhost:3000/api/auth/reset-password', {
			method: 'POST',
			body: JSON.stringify({
				token: 'invalid-token',
				password: 'newpassword123',
			}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(response.status).toBe(400);
		expect(data.success).toBe(false);
		expect(data.error.message).toBe('Token inválido o expirado');
	});
});

