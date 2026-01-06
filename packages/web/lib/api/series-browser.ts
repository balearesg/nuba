/**
 * Series API - Browser Client
 * Funciones para gestionar series desde el cliente (browser)
 */

import { apiRequest, ApiError } from './base';

export interface GetAllSeriesParams {
	page?: number;
	limit?: number;
	sort?: string;
	order?: 'asc' | 'desc';
}

export interface GetAllSeriesResponse {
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
 * Obtiene todas las series
 */
export async function getAllSeries(
	params?: GetAllSeriesParams
): Promise<GetAllSeriesResponse> {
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
		const endpoint = `/api/v1/series${queryString ? `?${queryString}` : ''}`;

		const response = await apiRequest<GetAllSeriesResponse>(endpoint, {
			method: 'GET',
		});

		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al obtener las series', 500);
	}
}

/**
 * Obtiene una serie por ID
 */
export async function getSeriesById(id: string): Promise<{ success: boolean; data: unknown }> {
	if (!id) {
		throw new ApiError('ID de serie requerido', 400);
	}

	try {
		const series = await apiRequest<{ success: boolean; data: unknown }>(
			`/api/v1/series/${id}`,
			{
				method: 'GET',
			}
		);

		return series;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al obtener la serie', 500);
	}
}

/**
 * Crea una nueva serie
 */
export async function createSeries(
	input: Record<string, unknown>
): Promise<{ success: boolean; data: unknown }> {
	try {
		const formData = new FormData();
		
		// Agregar campos de la serie al FormData
		Object.entries(input).forEach(([key, value]) => {
			if (key !== 'coverImg' && value !== undefined && value !== null) {
				formData.append(key, String(value));
			}
		});

		// Agregar archivo de portada si existe
		if (input.coverImg instanceof File) {
			formData.append('coverImg', input.coverImg);
		}

		const response = await apiRequest<{ success: boolean; data: unknown }>(
			'/api/v1/series',
			{
				method: 'POST',
				body: formData,
				headers: {}, // No establecer Content-Type, el navegador lo hará automáticamente para FormData
			}
		);

		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al crear la serie', 500);
	}
}

/**
 * Actualiza una serie existente
 */
export async function updateSeries(
	id: string,
	input: Record<string, unknown>
): Promise<{ success: boolean; data: unknown }> {
	if (!id) {
		throw new ApiError('ID de serie requerido', 400);
	}

	try {
		const formData = new FormData();
		
		// Agregar campos de la serie al FormData
		Object.entries(input).forEach(([key, value]) => {
			if (key !== 'coverImg' && value !== undefined && value !== null) {
				formData.append(key, String(value));
			}
		});

		// Agregar archivo de portada si existe
		if (input.coverImg instanceof File) {
			formData.append('coverImg', input.coverImg);
		}

		const response = await apiRequest<{ success: boolean; data: unknown }>(
			`/api/v1/series/${id}`,
			{
				method: 'PUT',
				body: formData,
				headers: {}, // No establecer Content-Type, el navegador lo hará automáticamente para FormData
			}
		);

		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al actualizar la serie', 500);
	}
}

/**
 * Elimina una serie
 */
export async function deleteSeries(id: string): Promise<{ success: boolean; message?: string }> {
	if (!id) {
		throw new ApiError('ID de serie requerido', 400);
	}

	try {
		const response = await apiRequest<{ success: boolean; message?: string }>(
			`/api/v1/series/${id}`,
			{
				method: 'DELETE',
			}
		);

		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al eliminar la serie', 500);
	}
}

/**
 * Obtiene una URL presignada para subir la portada de una nueva serie
 */
export async function getPresignedUrlForSeriesCover(input: {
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
		}>('/api/v1/series/upload/presigned-url', {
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
 * Obtiene una URL presignada para subir la portada de una serie existente
 */
export async function getPresignedUrlForSeriesCoverUpdate(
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
		throw new ApiError('ID de serie requerido', 400);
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
		}>(`/api/v1/series/${id}/upload/presigned-url`, {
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
 * Asocia una ruta de archivo ya subido al bucket para usar al crear una nueva serie
 */
export async function associateSeriesCoverImagePath(input: {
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
		}>('/api/v1/series/upload', {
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
 * Asocia una ruta de archivo ya subido al bucket y actualiza la serie existente
 */
export async function associateSeriesCoverImagePathUpdate(
	id: string,
	input: { coverImg: string }
): Promise<{
	status: boolean;
	data: unknown;
}> {
	if (!id) {
		throw new ApiError('ID de serie requerido', 400);
	}
	if (!input.coverImg) {
		throw new ApiError('Ruta de archivo requerida', 400);
	}

	try {
		const response = await apiRequest<{
			status: boolean;
			data: unknown;
		}>(`/api/v1/series/${id}/upload`, {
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

