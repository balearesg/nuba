/**
 * Tests para User Books API - Browser Client
 */

import {
	getAllUserBooks,
	getUserBookById,
	createUserBook,
} from '../user-books-browser';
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

describe('User Books API', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		Storage.prototype.getItem = jest.fn(() => 'mock-token');
	});

	describe('getAllUserBooks', () => {
		it('debe obtener todos los libros del usuario', async () => {
			const mockResponse = {
				success: true,
				data: [{ id: '1', userId: '1', bookId: '1' }],
				pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getAllUserBooks();

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/user-books', {
				method: 'GET',
			});
			expect(result).toEqual(mockResponse);
		});

		it('debe obtener libros del usuario con filtros', async () => {
			const mockResponse = {
				success: true,
				data: [{ id: '1', userId: '1', bookId: '1' }],
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			await getAllUserBooks({ userId: '1', page: 1, limit: 10 });

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/user-books?page=1&limit=10&userId=1',
				{
					method: 'GET',
				}
			);
		});
	});

	describe('getUserBookById', () => {
		it('debe obtener un libro del usuario por ID', async () => {
			const mockUserBook = { id: '1', userId: '1', bookId: '1' };
			mockApiRequest.mockResolvedValue(mockUserBook);

			const result = await getUserBookById('1');

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/user-books/1', {
				method: 'GET',
			});
			expect(result).toEqual(mockUserBook);
		});

		it('debe lanzar error si no se proporciona ID', async () => {
			await expect(getUserBookById('')).rejects.toThrow('ID requerido');
		});
	});

	describe('createUserBook', () => {
		it('debe crear un user-book (activar código)', async () => {
			const mockResponse = {
				success: true,
				data: { id: '1', userId: '1', bookId: '1' },
				status: true,
				message: 'Código activado correctamente',
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await createUserBook({ code: 'ABC123' });

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/user-books', {
				method: 'POST',
				body: JSON.stringify({ code: 'ABC123' }),
			});
			expect(result).toEqual(mockResponse);
		});

		it('debe crear un user-book con bookId', async () => {
			const mockResponse = {
				success: true,
				data: { id: '1', userId: '1', bookId: '1' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			await createUserBook({ code: 'ABC123', bookId: '1' });

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/user-books', {
				method: 'POST',
				body: JSON.stringify({ code: 'ABC123', bookId: '1' }),
			});
		});

		it('debe lanzar error si no se proporciona código', async () => {
			await expect(createUserBook({ code: '' })).rejects.toThrow('Código requerido');
		});

		it('debe manejar error 400 con mensaje mejorado', async () => {
			const error = new ApiError('Código inválido', 400, 'INVALID_CODE');
			mockApiRequest.mockRejectedValue(error);

			await expect(createUserBook({ code: 'INVALID' })).rejects.toThrow(
				'El código ingresado no es válido o ya fue utilizado.'
			);
		});

		it('debe manejar error 404 con mensaje mejorado', async () => {
			const error = new ApiError('No encontrado', 404, 'NOT_FOUND');
			mockApiRequest.mockRejectedValue(error);

			await expect(createUserBook({ code: 'NOTFOUND' })).rejects.toThrow(
				'No se encontró un libro asociado a este código.'
			);
		});
	});
});

