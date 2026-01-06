/**
 * Tests para Categories API - Browser Client
 */

import {
	getAllCategories,
	getCategoryById,
	createCategory,
	updateCategory,
	deleteCategory,
	getPresignedUrlForCategoryCover,
	getPresignedUrlForCategoryCoverUpdate,
	associateCategoryCoverImagePath,
	associateCategoryCoverImagePathUpdate,
} from '../categories-browser';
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

describe('Categories API', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		Storage.prototype.getItem = jest.fn(() => 'mock-token');
	});

	describe('getAllCategories', () => {
		it('debe obtener todas las categorías', async () => {
			const mockResponse = {
				success: true,
				data: [{ id: '1', name: 'Categoría 1' }],
				pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getAllCategories();

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/categories', {
				method: 'GET',
			});
			expect(result).toEqual(mockResponse);
		});

		it('debe obtener categorías con parámetros de paginación', async () => {
			const mockResponse = {
				success: true,
				data: [{ id: '1', name: 'Categoría 1' }],
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			await getAllCategories({ page: 2, limit: 20 });

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/categories?page=2&limit=20',
				{
					method: 'GET',
				}
			);
		});
	});

	describe('getCategoryById', () => {
		it('debe obtener una categoría por ID', async () => {
			const mockResponse = {
				success: true,
				data: { id: '1', name: 'Categoría 1' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getCategoryById('1');

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/categories/1', {
				method: 'GET',
			});
			expect(result).toEqual(mockResponse);
		});

		it('debe lanzar error si no se proporciona ID', async () => {
			await expect(getCategoryById('')).rejects.toThrow('ID de categoría requerido');
		});
	});

	describe('createCategory', () => {
		it('debe crear una categoría', async () => {
			const mockResponse = {
				success: true,
				data: { id: '1', name: 'Nueva Categoría' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await createCategory({ name: 'Nueva Categoría' });

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/categories', {
				method: 'POST',
				body: JSON.stringify({ name: 'Nueva Categoría' }),
			});
			expect(result).toEqual(mockResponse);
		});
	});

	describe('updateCategory', () => {
		it('debe actualizar una categoría', async () => {
			const mockResponse = {
				success: true,
				data: { id: '1', name: 'Categoría Actualizada' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await updateCategory('1', { name: 'Categoría Actualizada' });

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/categories/1', {
				method: 'PUT',
				body: JSON.stringify({ name: 'Categoría Actualizada' }),
			});
			expect(result).toEqual(mockResponse);
		});
	});

	describe('deleteCategory', () => {
		it('debe eliminar una categoría', async () => {
			const mockResponse = { success: true, message: 'Categoría eliminada' };
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await deleteCategory('1');

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/categories/1', {
				method: 'DELETE',
			});
			expect(result).toEqual(mockResponse);
		});
	});

	describe('getPresignedUrlForCategoryCover', () => {
		it('debe obtener URL presignada para portada', async () => {
			const mockResponse = {
				status: true,
				data: {
					url: 'https://presigned-url.com',
					path: 'categories/cover.jpg',
					method: 'PUT',
				},
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getPresignedUrlForCategoryCover({
				filename: 'cover.jpg',
			});

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/categories/upload/presigned-url',
				{
					method: 'POST',
					body: JSON.stringify({
						filename: 'cover.jpg',
					}),
				}
			);
			expect(result).toEqual(mockResponse);
		});
	});

	describe('getPresignedUrlForCategoryCoverUpdate', () => {
		it('debe obtener URL presignada para actualizar portada', async () => {
			const mockResponse = {
				status: true,
				data: {
					url: 'https://presigned-url.com',
					path: 'categories/cover.jpg',
					method: 'PUT',
				},
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getPresignedUrlForCategoryCoverUpdate('1', {
				filename: 'cover.jpg',
			});

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/categories/1/upload/presigned-url',
				{
					method: 'POST',
					body: JSON.stringify({
						filename: 'cover.jpg',
					}),
				}
			);
			expect(result).toEqual(mockResponse);
		});
	});

	describe('associateCategoryCoverImagePath', () => {
		it('debe asociar ruta de imagen para crear categoría', async () => {
			const mockResponse = {
				status: true,
				data: { coverImg: 'categories/cover.jpg' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await associateCategoryCoverImagePath({
				coverImg: 'categories/cover.jpg',
			});

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/categories/upload', {
				method: 'POST',
				body: JSON.stringify({
					coverImg: 'categories/cover.jpg',
				}),
			});
			expect(result).toEqual(mockResponse);
		});
	});

	describe('associateCategoryCoverImagePathUpdate', () => {
		it('debe asociar ruta de imagen para actualizar categoría', async () => {
			const mockResponse = {
				status: true,
				data: { id: '1', coverImg: 'categories/cover.jpg' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await associateCategoryCoverImagePathUpdate('1', {
				coverImg: 'categories/cover.jpg',
			});

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/categories/1/upload', {
				method: 'POST',
				body: JSON.stringify({
					coverImg: 'categories/cover.jpg',
				}),
			});
			expect(result).toEqual(mockResponse);
		});
	});
});

