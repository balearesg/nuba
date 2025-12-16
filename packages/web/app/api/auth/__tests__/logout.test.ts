/**
 * Tests para API Route: POST /api/auth/logout
 */

import { POST } from '../logout/route';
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

describe('POST /api/auth/logout', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('debe cerrar sesión correctamente', async () => {
		mockServerRequest.mockResolvedValue({});

		const response = await POST();
		const data = await response.json();

		expect(mockServerRequest).toHaveBeenCalledWith('/api/v1/auth/logout', {
			method: 'POST',
		});
		expect(response.status).toBe(200);
		expect(data.success).toBe(true);
	});

	it('debe manejar errores', async () => {
		const error = new ApiError('Error del servidor', 500, 'SERVER_ERROR');
		mockServerRequest.mockRejectedValue(error);

		const response = await POST();
		const data = await response.json();

		expect(response.status).toBe(500);
		expect(data.success).toBe(false);
		expect(data.error.message).toBe('Error del servidor');
	});
});

