/**
 * Tests para Auth API - Browser Client
 */

import {
	login,
	register,
	getUserMe,
	logout,
	forgotPassword,
	resetPassword,
	changePassword,
} from '../auth-browser';
import { apiRequest, ApiError, saveTokenToStorage, removeTokenFromStorage } from '../base';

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
	saveTokenToStorage: jest.fn(),
	removeTokenFromStorage: jest.fn(),
}));

const mockApiRequest = apiRequest as jest.MockedFunction<typeof apiRequest>;
const mockSaveToken = saveTokenToStorage as jest.MockedFunction<typeof saveTokenToStorage>;
const mockRemoveToken = removeTokenFromStorage as jest.MockedFunction<typeof removeTokenFromStorage>;

describe('Auth API', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		Storage.prototype.getItem = jest.fn(() => 'mock-token');
	});

	describe('login', () => {
		it('debe iniciar sesión correctamente', async () => {
			const mockResponse = {
				token: 'mock-jwt-token',
				user: {
					id: '1',
					email: 'test@example.com',
					names: 'Test',
					lastNames: 'User',
				},
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await login({
				email: 'test@example.com',
				password: 'password123',
			});

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/auth/login', {
				method: 'POST',
				body: JSON.stringify({
					email: 'test@example.com',
					password: 'password123',
				}),
				skipAuth: true,
			});
			expect(mockSaveToken).toHaveBeenCalledWith('mock-jwt-token');
			expect(result).toEqual(mockResponse);
		});

		it('debe manejar errores de login', async () => {
			const error = new ApiError('Credenciales inválidas', 401);
			mockApiRequest.mockRejectedValue(error);

			await expect(
				login({ email: 'test@example.com', password: 'wrong' })
			).rejects.toThrow('Credenciales inválidas');
		});
	});

	describe('register', () => {
		it('debe registrar un nuevo usuario', async () => {
			const mockResponse = {
				token: 'mock-jwt-token',
				user: {
					id: '1',
					email: 'new@example.com',
					names: 'New',
					lastNames: 'User',
				},
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await register({
				email: 'new@example.com',
				password: 'password123',
				name: 'New',
				lastNames: 'User',
			});

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/auth/register', {
				method: 'POST',
				body: JSON.stringify({
					email: 'new@example.com',
					password: 'password123',
					name: 'New',
					lastNames: 'User',
				}),
				skipAuth: true,
			});
			expect(mockSaveToken).toHaveBeenCalledWith('mock-jwt-token');
			expect(result).toEqual(mockResponse);
		});
	});

	describe('getUserMe', () => {
		it('debe obtener el usuario actual', async () => {
			const mockResponse = {
				user: {
					id: '1',
					email: 'test@example.com',
					names: 'Test',
					lastNames: 'User',
				},
			};
			mockApiRequest.mockResolvedValue(mockResponse);

			const result = await getUserMe();

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/auth/user/me');
			expect(result).toEqual(mockResponse);
		});
	});

	describe('logout', () => {
		it('debe cerrar sesión correctamente', async () => {
			mockApiRequest.mockResolvedValue({});

			await logout();

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/auth/logout', {
				method: 'POST',
			});
			expect(mockRemoveToken).toHaveBeenCalled();
		});

		it('debe eliminar token incluso si hay error en el servidor', async () => {
			const error = new ApiError('Error del servidor', 500);
			mockApiRequest.mockRejectedValue(error);

			await logout();

			expect(mockRemoveToken).toHaveBeenCalled();
		});
	});

	describe('forgotPassword', () => {
		it('debe enviar solicitud de recuperación de contraseña', async () => {
			mockApiRequest.mockResolvedValue({});

			await forgotPassword({ email: 'test@example.com' });

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/auth/forgot-password', {
				method: 'POST',
				body: JSON.stringify({ email: 'test@example.com' }),
				skipAuth: true,
			});
		});
	});

	describe('resetPassword', () => {
		it('debe resetear la contraseña', async () => {
			mockApiRequest.mockResolvedValue({});

			await resetPassword({
				token: 'reset-token',
				password: 'newpassword123',
			});

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/auth/reset-password', {
				method: 'POST',
				body: JSON.stringify({
					token: 'reset-token',
					password: 'newpassword123',
				}),
				skipAuth: true,
			});
		});
	});

	describe('changePassword', () => {
		it('debe cambiar la contraseña', async () => {
			mockApiRequest.mockResolvedValue({});

			await changePassword({
				currentPassword: 'oldpassword123',
				newPassword: 'newpassword123',
			});

			expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/auth/change-password', {
				method: 'POST',
				body: JSON.stringify({
					currentPassword: 'oldpassword123',
					newPassword: 'newpassword123',
				}),
			});
		});
	});
});

