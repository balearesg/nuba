/**
 * Tests para API Route: POST /api/codes
 */

import { POST } from '../route';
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

describe('POST /api/codes', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('debe registrar un código correctamente', async () => {
		const mockResponse = {
			success: true,
			data: {
				id: '1',
				code: 'NEWCODE123',
				bookId: 'book1',
				isActive: true,
			},
		};

		mockServerRequest.mockResolvedValue(mockResponse);

		const request = new NextRequest('http://localhost:3000/api/codes', {
			method: 'POST',
			body: JSON.stringify({
				code: 'NEWCODE123',
				bookId: 'book1',
			}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(mockServerRequest).toHaveBeenCalledWith('/api/v1/codes', {
			method: 'POST',
			body: JSON.stringify({
				code: 'NEWCODE123',
				bookId: 'book1',
			}),
		});
		expect(response.status).toBe(200);
		expect(data).toEqual(mockResponse);
	});

	it('debe manejar errores de código duplicado', async () => {
		const error = new ApiError('El código ya existe', 400, 'CODE_EXISTS');
		mockServerRequest.mockRejectedValue(error);

		const request = new NextRequest('http://localhost:3000/api/codes', {
			method: 'POST',
			body: JSON.stringify({
				code: 'EXISTINGCODE',
				bookId: 'book1',
			}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(response.status).toBe(400);
		expect(data.success).toBe(false);
		expect(data.error.message).toBe('El código ya existe');
	});

	it('debe manejar errores de validación', async () => {
		const error = new ApiError('Datos inválidos', 400, 'VALIDATION_ERROR', {
			code: 'El código es requerido',
		});
		mockServerRequest.mockRejectedValue(error);

		const request = new NextRequest('http://localhost:3000/api/codes', {
			method: 'POST',
			body: JSON.stringify({}),
		});

		const response = await POST(request);
		const data = await response.json();

		expect(response.status).toBe(400);
		expect(data.success).toBe(false);
		expect(data.error.message).toBe('Datos inválidos');
		expect(data.error.details).toEqual({
			code: 'El código es requerido',
		});
	});
});

