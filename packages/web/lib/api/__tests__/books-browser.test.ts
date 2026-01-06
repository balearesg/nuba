/**
 * Tests para Books API - Browser Client
 */

import {
	getAllBooks,
	getBookById,
	getBookCategories,
	getBookContent,
	getBookContentById,
	createBook,
	updateBook,
	deleteBook,
	getPresignedUrlForBookCover,
	getPresignedUrlForBookCoverUpdate,
	associateCoverImagePath,
	associateCoverImagePathUpdate,
	getPresignedUrlForContent,
	associateContentFilePaths,
	createContent,
	updateContent,
} from '../books-browser';
import { apiRequest, ApiError } from '../base';

// Mock del módulo base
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

describe('Books API', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		// Mock de localStorage
		Storage.prototype.getItem = jest.fn(() => 'mock-token');
	});

	describe('getAllBooks', () => {
		it('debe obtener todos los libros sin parámetros', async () => {
			const mockResponse = {
				success: true,
				data: [{ id: '1', title: 'Libro 1' }],
				pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getAllBooks();

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/books', {
				method: 'GET',
			});
			expect(result).toEqual(mockResponse);
		});

		it('debe obtener todos los libros con parámetros de paginación', async () => {
			const mockResponse = {
				success: true,
				data: [{ id: '1', title: 'Libro 1' }],
				pagination: { page: 2, limit: 20, total: 1, totalPages: 1 },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getAllBooks({ page: 2, limit: 20 });

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/books?page=2&limit=20',
				{
					method: 'GET',
				}
			);
			expect(result).toEqual(mockResponse);
		});

		it('debe manejar errores correctamente', async () => {
			const error = new ApiError('Error de red', 500);
			mockApiRequest.mockRejectedValue(error);

			await expect(getAllBooks()).rejects.toThrow('Error de red');
		});
	});

	describe('getBookById', () => {
		it('debe obtener un libro por ID', async () => {
			const mockBook = { id: '1', title: 'Libro 1' };
			mockApiRequest.mockResolvedValue(mockBook);

			const result = await getBookById('1');

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/books/1', {
				method: 'GET',
			});
			expect(result).toEqual(mockBook);
		});

		it('debe lanzar error si no se proporciona ID', async () => {
			await expect(getBookById('')).rejects.toThrow('ID de libro requerido');
		});
	});

	describe('getBookCategories', () => {
		it('debe obtener las categorías de un libro', async () => {
			const mockResponse = {
				success: true,
				data: [{ id: '1', name: 'Categoría 1' }],
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getBookCategories('1');

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/books/1/categories', {
				method: 'GET',
			});
			expect(result).toEqual(mockResponse);
		});

		it('debe lanzar error si no se proporciona bookId', async () => {
			await expect(getBookCategories('')).rejects.toThrow('ID de libro requerido');
		});
	});

	describe('getBookContent', () => {
		it('debe obtener el contenido de un libro', async () => {
			const mockResponse = {
				success: true,
				data: [{ id: '1', title: 'Contenido 1' }],
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getBookContent('1');

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/books/1/categories/content',
				{
					method: 'GET',
				}
			);
			expect(result).toEqual(mockResponse);
		});
	});

	describe('getBookContentById', () => {
		it('debe obtener un contenido específico', async () => {
			const mockResponse = {
				success: true,
				data: { id: '1', title: 'Contenido 1' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getBookContentById('1', '2', '3');

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/books/1/categories/2/content/3',
				{
					method: 'GET',
				}
			);
			expect(result).toEqual(mockResponse);
		});

		it('debe lanzar error si faltan IDs', async () => {
			await expect(getBookContentById('', '2', '3')).rejects.toThrow('IDs requeridos');
		});
	});

	describe('createBook', () => {
		it('debe crear un libro sin archivo', async () => {
			const mockResponse = {
				success: true,
				data: { id: '1', title: 'Nuevo Libro' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await createBook({ title: 'Nuevo Libro', author: 'Autor' });

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/books', {
				method: 'POST',
				body: expect.any(FormData),
				headers: {},
			});
			expect(result).toEqual(mockResponse);
		});

		it('debe crear un libro con archivo de portada', async () => {
			const mockFile = new File(['content'], 'cover.jpg', { type: 'image/jpeg' });
			const mockResponse = {
				success: true,
				data: { id: '1', title: 'Nuevo Libro' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await createBook({
				title: 'Nuevo Libro',
				coverImg: mockFile,
			});

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/books', {
				method: 'POST',
				body: expect.any(FormData),
				headers: {},
			});
			expect(result).toEqual(mockResponse);
		});
	});

	describe('updateBook', () => {
		it('debe actualizar un libro', async () => {
			const mockResponse = {
				success: true,
				data: { id: '1', title: 'Libro Actualizado' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await updateBook('1', { title: 'Libro Actualizado' });

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/books/1', {
				method: 'PUT',
				body: expect.any(FormData),
				headers: {},
			});
			expect(result).toEqual(mockResponse);
		});

		it('debe lanzar error si no se proporciona ID', async () => {
			await expect(updateBook('', { title: 'Libro' })).rejects.toThrow(
				'ID de libro requerido'
			);
		});
	});

	describe('deleteBook', () => {
		it('debe eliminar un libro', async () => {
			const mockResponse = { success: true, message: 'Libro eliminado' };
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await deleteBook('1');

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/books/1', {
				method: 'DELETE',
			});
			expect(result).toEqual(mockResponse);
		});

		it('debe lanzar error si no se proporciona ID', async () => {
			await expect(deleteBook('')).rejects.toThrow('ID de libro requerido');
		});
	});

	describe('getPresignedUrlForBookCover', () => {
		it('debe obtener URL presignada para portada', async () => {
			const mockResponse = {
				status: true,
				data: {
					url: 'https://presigned-url.com',
					path: 'books/cover.jpg',
					method: 'PUT',
					headers: { 'Content-Type': 'image/jpeg' },
				},
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getPresignedUrlForBookCover({
				filename: 'cover.jpg',
				mimeType: 'image/jpeg',
			});

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/books/upload/presigned-url',
				{
					method: 'POST',
					body: JSON.stringify({
						filename: 'cover.jpg',
						mimeType: 'image/jpeg',
					}),
				}
			);
			expect(result).toEqual(mockResponse);
		});

		it('debe lanzar error si no se proporciona filename', async () => {
			await expect(
				getPresignedUrlForBookCover({ filename: '' })
			).rejects.toThrow('Nombre de archivo requerido');
		});
	});

	describe('getPresignedUrlForBookCoverUpdate', () => {
		it('debe obtener URL presignada para actualizar portada', async () => {
			const mockResponse = {
				status: true,
				data: {
					url: 'https://presigned-url.com',
					path: 'books/cover.jpg',
					method: 'PUT',
				},
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getPresignedUrlForBookCoverUpdate('1', {
				filename: 'cover.jpg',
			});

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/books/1/upload/presigned-url',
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

	describe('associateCoverImagePath', () => {
		it('debe asociar ruta de imagen para crear libro', async () => {
			const mockResponse = {
				status: true,
				data: { coverImg: 'books/cover.jpg' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await associateCoverImagePath({
				coverImg: 'books/cover.jpg',
			});

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/books/upload', {
				method: 'POST',
				body: JSON.stringify({
					coverImg: 'books/cover.jpg',
				}),
			});
			expect(result).toEqual(mockResponse);
		});
	});

	describe('associateCoverImagePathUpdate', () => {
		it('debe asociar ruta de imagen para actualizar libro', async () => {
			const mockResponse = {
				status: true,
				data: { id: '1', coverImg: 'books/cover.jpg' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await associateCoverImagePathUpdate('1', {
				coverImg: 'books/cover.jpg',
			});

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/books/1/upload', {
				method: 'POST',
				body: JSON.stringify({
					coverImg: 'books/cover.jpg',
				}),
			});
			expect(result).toEqual(mockResponse);
		});
	});

	describe('getPresignedUrlForContent', () => {
		it('debe obtener URL presignada para contenido', async () => {
			const mockResponse = {
				status: true,
				data: {
					url: 'https://presigned-url.com',
					path: 'content/file.jpg',
					method: 'PUT',
				},
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getPresignedUrlForContent('1', '2', {
				field: 'thumbnailImg',
				filename: 'file.jpg',
			});

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/books/1/categories/2/content/upload/presigned-url',
				{
					method: 'POST',
					body: JSON.stringify({
						field: 'thumbnailImg',
						filename: 'file.jpg',
					}),
				}
			);
			expect(result).toEqual(mockResponse);
		});
	});

	describe('associateContentFilePaths', () => {
		it('debe asociar rutas de archivos de contenido', async () => {
			const mockResponse = {
				status: true,
				data: {
					thumbnailImg: 'content/thumb.jpg',
					url: 'content/file.mp4',
				},
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await associateContentFilePaths('1', '2', {
				thumbnailImg: 'content/thumb.jpg',
				url: 'content/file.mp4',
			});

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/books/1/categories/2/content/upload',
				{
					method: 'POST',
					body: JSON.stringify({
						thumbnailImg: 'content/thumb.jpg',
						url: 'content/file.mp4',
					}),
				}
			);
			expect(result).toEqual(mockResponse);
		});
	});

	describe('createContent', () => {
		it('debe crear contenido', async () => {
			const mockResponse = {
				success: true,
				data: { id: '1', title: 'Nuevo Contenido' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await createContent('1', '2', { title: 'Nuevo Contenido' });

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/books/1/categories/2/content',
				{
					method: 'POST',
					body: expect.any(FormData),
					headers: {},
				}
			);
			expect(result).toEqual(mockResponse);
		});
	});

	describe('updateContent', () => {
		it('debe actualizar contenido', async () => {
			const mockResponse = {
				success: true,
				data: { id: '1', title: 'Contenido Actualizado' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await updateContent('1', '2', '3', {
				title: 'Contenido Actualizado',
			});

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/books/1/categories/2/content/3',
				{
					method: 'PUT',
					body: expect.any(FormData),
					headers: {},
				}
			);
			expect(result).toEqual(mockResponse);
		});
	});
});

