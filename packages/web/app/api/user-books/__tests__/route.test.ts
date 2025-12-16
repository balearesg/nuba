/**
 * Tests para API Route: GET /api/user-books y POST /api/user-books
 */

import { GET, POST } from '../route';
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

describe('GET /api/user-books', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('debe obtener todos los libros del usuario correctamente', async () => {
		const mockResponse = {
			success: true,
			data: [
				{
					id: '1',
					userId: 'user1',
					bookId: 'book1',
					book: {
						id: 'book1',
						title: 'Libro 1',
					},
				},
			],
			pagination: {
				page: 1,
				limit: 10,
				total: 1,
				totalPages: 1,
			},
		};

		mockServerRequest.mockResolvedValue(mockResponse);

		const request = new NextRequest('http://localhost:3000/api/user-books?page=1&limit=10');
		const response = await GET(request);
		const data = await response.json();

		expect(mockServerRequest).toHaveBeenCalledWith('/api/v1/user-books?page=1&limit=10', {
			method: 'GET',
		});
		expect(response.status).toBe(200);
		expect(data).toEqual(mockResponse);
	});

	it('debe manejar errores', async () => {
		const error = new ApiError('No autorizado', 401, 'UNAUTHORIZED');
		mockServerRequest.mockRejectedValue(error);

		const request = new NextRequest('http://localhost:3000/api/user-books');
		const response = await GET(request);
		const data = await response.json();

		expect(response.status).toBe(401);
		expect(data.success).toBe(false);
		expect(data.error.message).toBe('No autorizado');
	});
});

describe('POST /api/user-books', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('debe activar un código correctamente', async () => {
		const mockResponse = {
			success: true,
			data: {
				id: '1',
				userId: 'user1',
				bookId: 'book1',
				code: 'ABC123',
			},
		};

		mockServerRequest.mockResolvedValue(mockResponse);

		const request = new NextRequest('http://localhost:3000/api/user-books', {
			method: 'POST',
			body: JSON.stringify({
				code: 'ABC123',
			}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(mockServerRequest).toHaveBeenCalledWith('/api/v1/user-books', {
			method: 'POST',
			body: JSON.stringify({
				code: 'ABC123',
			}),
		});
		expect(response.status).toBe(200);
		expect(data).toEqual(mockResponse);
	});

	it('debe manejar errores de código inválido', async () => {
		const error = new ApiError('Código inválido o ya utilizado', 400, 'INVALID_CODE');
		mockServerRequest.mockRejectedValue(error);

		const request = new NextRequest('http://localhost:3000/api/user-books', {
			method: 'POST',
			body: JSON.stringify({
				code: 'INVALID',
			}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(response.status).toBe(400);
		expect(data.success).toBe(false);
		expect(data.error.message).toBe('Código inválido o ya utilizado');
	});
});

