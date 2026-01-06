/**
 * Tests para Series API - Browser Client
 */

import {
	getAllSeries,
	getSeriesById,
	createSeries,
	updateSeries,
	deleteSeries,
	getPresignedUrlForSeriesCover,
	getPresignedUrlForSeriesCoverUpdate,
	associateSeriesCoverImagePath,
	associateSeriesCoverImagePathUpdate,
} from '../series-browser';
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

describe('Series API', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		Storage.prototype.getItem = jest.fn(() => 'mock-token');
	});

	describe('getAllSeries', () => {
		it('debe obtener todas las series', async () => {
			const mockResponse = {
				success: true,
				data: [{ id: '1', name: 'Serie 1' }],
				pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getAllSeries();

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/series', {
				method: 'GET',
			});
			expect(result).toEqual(mockResponse);
		});
	});

	describe('getSeriesById', () => {
		it('debe obtener una serie por ID', async () => {
			const mockResponse = {
				success: true,
				data: { id: '1', name: 'Serie 1' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getSeriesById('1');

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/series/1', {
				method: 'GET',
			});
			expect(result).toEqual(mockResponse);
		});
	});

	describe('createSeries', () => {
		it('debe crear una serie', async () => {
			const mockResponse = {
				success: true,
				data: { id: '1', name: 'Nueva Serie' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await createSeries({ name: 'Nueva Serie' });

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/series', {
				method: 'POST',
				body: expect.any(FormData),
				headers: {},
			});
			expect(result).toEqual(mockResponse);
		});
	});

	describe('updateSeries', () => {
		it('debe actualizar una serie', async () => {
			const mockResponse = {
				success: true,
				data: { id: '1', name: 'Serie Actualizada' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await updateSeries('1', { name: 'Serie Actualizada' });

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/series/1', {
				method: 'PUT',
				body: expect.any(FormData),
				headers: {},
			});
			expect(result).toEqual(mockResponse);
		});
	});

	describe('deleteSeries', () => {
		it('debe eliminar una serie', async () => {
			const mockResponse = { success: true, message: 'Serie eliminada' };
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await deleteSeries('1');

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/series/1', {
				method: 'DELETE',
			});
			expect(result).toEqual(mockResponse);
		});
	});

	describe('getPresignedUrlForSeriesCover', () => {
		it('debe obtener URL presignada para portada', async () => {
			const mockResponse = {
				status: true,
				data: {
					url: 'https://presigned-url.com',
					path: 'series/cover.jpg',
					method: 'PUT',
				},
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getPresignedUrlForSeriesCover({
				filename: 'cover.jpg',
			});

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/series/upload/presigned-url',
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

	describe('getPresignedUrlForSeriesCoverUpdate', () => {
		it('debe obtener URL presignada para actualizar portada', async () => {
			const mockResponse = {
				status: true,
				data: {
					url: 'https://presigned-url.com',
					path: 'series/cover.jpg',
					method: 'PUT',
				},
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getPresignedUrlForSeriesCoverUpdate('1', {
				filename: 'cover.jpg',
			});

			expect(mockApiRequest).toHaveBeenCalledWith(
				'/api/v1/series/1/upload/presigned-url',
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

	describe('associateSeriesCoverImagePath', () => {
		it('debe asociar ruta de imagen para crear serie', async () => {
			const mockResponse = {
				status: true,
				data: { coverImg: 'series/cover.jpg' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await associateSeriesCoverImagePath({
				coverImg: 'series/cover.jpg',
			});

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/series/upload', {
				method: 'POST',
				body: JSON.stringify({
					coverImg: 'series/cover.jpg',
				}),
			});
			expect(result).toEqual(mockResponse);
		});
	});

	describe('associateSeriesCoverImagePathUpdate', () => {
		it('debe asociar ruta de imagen para actualizar serie', async () => {
			const mockResponse = {
				status: true,
				data: { id: '1', coverImg: 'series/cover.jpg' },
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await associateSeriesCoverImagePathUpdate('1', {
				coverImg: 'series/cover.jpg',
			});

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/series/1/upload', {
				method: 'POST',
				body: JSON.stringify({
					coverImg: 'series/cover.jpg',
				}),
			});
			expect(result).toEqual(mockResponse);
		});
	});
});

