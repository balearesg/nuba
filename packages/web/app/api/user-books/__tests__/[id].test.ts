/**
 * Tests para API Route: GET /api/user-books/[id]
 */

import { GET } from '../[id]/route';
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

describe('GET /api/user-books/[id]', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('debe obtener un libro del usuario por ID correctamente', async () => {
		const mockResponse = {
			success: true,
			data: {
				id: '1',
				userId: 'user1',
				bookId: 'book1',
				book: {
					id: 'book1',
					title: 'Libro 1',
					categories: [
						{
							id: 'cat1',
							name: 'Categoría 1',
							content: [
								{
									id: 'content1',
									title: 'Contenido 1',
								},
							],
						},
					],
				},
			},
		};

		mockServerRequest.mockResolvedValue(mockResponse);

		const params = Promise.resolve({ id: '1' });
		const response = await GET({} as any, { params });
		const data = await response.json();

		expect(mockServerRequest).toHaveBeenCalledWith('/api/v1/user-books/1', {
			method: 'GET',
		});
		expect(response.status).toBe(200);
		expect(data).toEqual(mockResponse);
	});

	it('debe manejar errores cuando el libro no existe', async () => {
		const error = new ApiError('Libro no encontrado', 404, 'NOT_FOUND');
		mockServerRequest.mockRejectedValue(error);

		const params = Promise.resolve({ id: '999' });
		const response = await GET({} as any, { params });
		const data = await response.json();

		expect(response.status).toBe(404);
		expect(data.success).toBe(false);
		expect(data.error.message).toBe('Libro no encontrado');
	});
});

