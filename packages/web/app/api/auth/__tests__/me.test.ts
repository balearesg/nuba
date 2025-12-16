/**
 * Tests para API Route: GET /api/auth/me
 */

import { GET } from '../me/route';
import { serverRequest, ApiError } from '@/lib/api/server-client';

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

describe('GET /api/auth/me', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('debe obtener el usuario actual correctamente', async () => {
		const mockResponse = {
			user: {
				id: '1',
				email: 'test@example.com',
				names: 'Test',
				lastNames: 'User',
			},
		};

		mockServerRequest.mockResolvedValue(mockResponse);

		const response = await GET();
		const data = await response.json();

		expect(mockServerRequest).toHaveBeenCalledWith('/api/v1/auth/user/me', {
			method: 'GET',
		});
		expect(response.status).toBe(200);
		expect(data).toEqual(mockResponse);
	});

	it('debe manejar errores de autenticación', async () => {
		const error = new ApiError('Token inválido', 401, 'INVALID_TOKEN');
		mockServerRequest.mockRejectedValue(error);

		const response = await GET();
		const data = await response.json();

		expect(response.status).toBe(401);
		expect(data.success).toBe(false);
		expect(data.error.message).toBe('Token inválido');
	});
});

