/**
 * Tests para Content Types API - Browser Client
 */

import { getAllContentTypes } from '../content-types-browser';
import { apiRequest, ApiError } from '../base';

jest.mock('../base', () => ({
	apiRequest: jest.fn(),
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

const mockApiRequest = apiRequest as jest.MockedFunction<typeof apiRequest>;

describe('Content Types API', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		Storage.prototype.getItem = jest.fn(() => 'mock-token');
	});

	describe('getAllContentTypes', () => {
		it('debe obtener todos los tipos de contenido', async () => {
			const mockResponse = {
				success: true,
				data: [
					{ id: '1', name: 'Video' },
					{ id: '2', name: 'Audio' },
				],
				pagination: { page: 1, limit: 10, total: 2, totalPages: 1 },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getAllContentTypes();

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/content-types', {
				method: 'GET',
			});
			expect(result).toEqual(mockResponse);
		});

		it('debe obtener tipos de contenido con parámetros de paginación', async () => {
			const mockResponse = {
				success: true,
				data: [{ id: '1', name: 'Video' }],
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			await getAllContentTypes({ page: 2, limit: 20 });

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/content-types?page=2&limit=20',
				{
					method: 'GET',
				}
			);
		});

		it('debe manejar errores correctamente', async () => {
			const error = new ApiError('Error de red', 500);
			mockApiRequest.mockRejectedValue(error);

			await expect(getAllContentTypes()).rejects.toThrow('Error de red');
		});
	});
});

