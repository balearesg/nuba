/**
 * Categories API - Browser Client
 * Funciones para gestionar categorías desde el cliente (browser)
 */

import { apiRequest, ApiError } from './base';

export interface GetAllCategoriesParams {
	page?: number;
	limit?: number;
	sort?: string;
	order?: 'asc' | 'desc';
}

export interface GetAllCategoriesResponse {
	success: boolean;
	data: unknown[];
	pagination?: {
		page: number;
		limit: number;
		total: number;
		totalPages: number;
	};
}

/**
 * Obtiene todas las categorías
 */
export async function getAllCategories(
	params?: GetAllCategoriesParams
): Promise<GetAllCategoriesResponse> {
	try {
		const queryParams = new URLSearchParams();

		if (params?.page) {
			queryParams.append('page', params.page.toString());
		}
		if (params?.limit) {
			queryParams.append('limit', params.limit.toString());
		}
		if (params?.sort) {
			queryParams.append('sort', params.sort);
		}
		if (params?.order) {
			queryParams.append('order', params.order);
		}

		const queryString = queryParams.toString();
		const endpoint = `/api/v1/categories${queryString ? `?${queryString}` : ''}`;

		const response = await apiRequest<GetAllCategoriesResponse>(endpoint, {
			method: 'GET',
		});

		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al obtener las categorías', 500);
	}
}

/**
 * Obtiene una categoría por ID
 */
export async function getCategoryById(id: string): Promise<{ success: boolean; data: unknown }> {
	if (!id) {
		throw new ApiError('ID de categoría requerido', 400);
	}

	try {
		const category = await apiRequest<{ success: boolean; data: unknown }>(
			`/api/v1/categories/${id}`,
			{
				method: 'GET',
			}
		);

		return category;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al obtener la categoría', 500);
	}
}

/**
 * Crea una nueva categoría
 */
export async function createCategory(
	input: Record<string, unknown>
): Promise<{ success: boolean; data: unknown }> {
	try {
		const response = await apiRequest<{ success: boolean; data: unknown }>(
			'/api/v1/categories',
			{
				method: 'POST',
				body: JSON.stringify(input),
			}
		);

		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al crear la categoría', 500);
	}
}

/**
 * Actualiza una categoría existente
 */
export async function updateCategory(
	id: string,
	input: Record<string, unknown>
): Promise<{ success: boolean; data: unknown }> {
	if (!id) {
		throw new ApiError('ID de categoría requerido', 400);
	}

	try {
		const response = await apiRequest<{ success: boolean; data: unknown }>(
			`/api/v1/categories/${id}`,
			{
				method: 'PUT',
				body: JSON.stringify(input),
			}
		);

		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al actualizar la categoría', 500);
	}
}

/**
 * Elimina una categoría
 */
export async function deleteCategory(
	id: string
): Promise<{ success: boolean; message?: string }> {
	if (!id) {
		throw new ApiError('ID de categoría requerido', 400);
	}

	try {
		const response = await apiRequest<{ success: boolean; message?: string }>(
			`/api/v1/categories/${id}`,
			{
				method: 'DELETE',
			}
		);

		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al eliminar la categoría', 500);
	}
}

/**
 * Obtiene una URL presignada para subir la portada de una nueva categoría
 */
export async function getPresignedUrlForCategoryCover(input: {
	filename: string;
	mimeType?: string;
	expiresIn?: number;
}): Promise<{
	status: boolean;
	data: {
		url: string;
		path: string;
		method: string;
		headers?: { 'Content-Type': string };
	};
}> {
	if (!input.filename) {
		throw new ApiError('Nombre de archivo requerido', 400);
	}

	try {
		const response = await apiRequest<{
			status: boolean;
			data: {
				url: string;
				path: string;
				method: string;
				headers?: { 'Content-Type': string };
			};
		}>('/api/v1/categories/upload/presigned-url', {
			method: 'POST',
			body: JSON.stringify({
				filename: input.filename,
				...(input.mimeType && { mimeType: input.mimeType }),
				...(input.expiresIn && { expiresIn: input.expiresIn }),
			}),
		});

		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al obtener la URL presignada', 500);
	}
}

/**
 * Obtiene una URL presignada para subir la portada de una categoría existente
 */
export async function getPresignedUrlForCategoryCoverUpdate(
	id: string,
	input: {
		filename: string;
		mimeType?: string;
		expiresIn?: number;
	}
): Promise<{
	status: boolean;
	data: {
		url: string;
		path: string;
		method: string;
		headers?: { 'Content-Type': string };
	};
}> {
	if (!id) {
		throw new ApiError('ID de categoría requerido', 400);
	}
	if (!input.filename) {
		throw new ApiError('Nombre de archivo requerido', 400);
	}

	try {
		const response = await apiRequest<{
			status: boolean;
			data: {
				url: string;
				path: string;
				method: string;
				headers?: { 'Content-Type': string };
			};
		}>(`/api/v1/categories/${id}/upload/presigned-url`, {
			method: 'POST',
			body: JSON.stringify({
				filename: input.filename,
				...(input.mimeType && { mimeType: input.mimeType }),
				...(input.expiresIn && { expiresIn: input.expiresIn }),
			}),
		});

		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al obtener la URL presignada', 500);
	}
}

/**
 * Asocia una ruta de archivo ya subido al bucket para usar al crear una nueva categoría
 */
export async function associateCategoryCoverImagePath(input: {
	coverImg: string;
}): Promise<{
	status: boolean;
	data: {
		coverImg: string;
	};
}> {
	if (!input.coverImg) {
		throw new ApiError('Ruta de archivo requerida', 400);
	}

	try {
		const response = await apiRequest<{
			status: boolean;
			data: {
				coverImg: string;
			};
		}>('/api/v1/categories/upload', {
			method: 'POST',
			body: JSON.stringify({
				coverImg: input.coverImg,
			}),
		});

		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al asociar la ruta de la imagen', 500);
	}
}

/**
 * Asocia una ruta de archivo ya subido al bucket y actualiza la categoría existente
 */
export async function associateCategoryCoverImagePathUpdate(
	id: string,
	input: { coverImg: string }
): Promise<{
	status: boolean;
	data: unknown;
}> {
	if (!id) {
		throw new ApiError('ID de categoría requerido', 400);
	}
	if (!input.coverImg) {
		throw new ApiError('Ruta de archivo requerida', 400);
	}

	try {
		const response = await apiRequest<{
			status: boolean;
			data: unknown;
		}>(`/api/v1/categories/${id}/upload`, {
			method: 'POST',
			body: JSON.stringify({
				coverImg: input.coverImg,
			}),
		});

		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al asociar la ruta de la imagen', 500);
	}
}

