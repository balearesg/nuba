/**
 * Tests para Codes API - Browser Client
 */

import { getAllCodes, getCodeById, createCode } from '../codes-browser';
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

describe('Codes API', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		Storage.prototype.getItem = jest.fn(() => 'mock-token');
	});

	describe('getAllCodes', () => {
		it('debe obtener todos los códigos', async () => {
			const mockResponse = {
				success: true,
				data: [{ id: '1', code: 'ABC123' }],
				pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getAllCodes();

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/codes', {
				method: 'GET',
			});
			expect(result).toEqual(mockResponse);
		});

		it('debe obtener códigos con parámetros de paginación', async () => {
			const mockResponse = {
				success: true,
				data: [{ id: '1', code: 'ABC123' }],
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			await getAllCodes({ page: 2, limit: 20 });

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/codes?page=2&limit=20', {
				method: 'GET',
			});
		});
	});

	describe('getCodeById', () => {
		it('debe obtener un código por ID', async () => {
			const mockCode = { id: '1', code: 'ABC123' };
			mockApiRequest.mockResolvedValue(mockCode);

			const result = await getCodeById('1');

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/codes/1', {
				method: 'GET',
			});
			expect(result).toEqual(mockCode);
		});

		it('debe lanzar error si no se proporciona ID', async () => {
			await expect(getCodeById('')).rejects.toThrow('ID de código requerido');
		});
	});

	describe('createCode', () => {
		it('debe crear un código', async () => {
			const mockCode = { id: '1', code: 'NEW123' };
			mockApiRequest.mockResolvedValue(mockCode);

			const result = await createCode({ code: 'NEW123', bookId: '1' });

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/codes', {
				method: 'POST',
				body: JSON.stringify({ code: 'NEW123', bookId: '1' }),
			});
			expect(result).toEqual(mockCode);
		});

		it('debe manejar errores correctamente', async () => {
			const error = new ApiError('Error al crear código', 400);
			mockApiRequest.mockRejectedValue(error);

			await expect(createCode({ code: 'NEW123' })).rejects.toThrow('Error al crear código');
		});
	});
});

