/**
 * Content Types API - Browser Client
 * Funciones para gestionar tipos de contenido desde el cliente (browser)
 */

import { apiRequest, ApiError } from './base';

export interface GetAllContentTypesParams {
	page?: number;
	limit?: number;
	sort?: string;
	order?: 'asc' | 'desc';
}

export interface GetAllContentTypesResponse {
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
 * Obtiene todos los tipos de contenido
 */
export async function getAllContentTypes(
	params?: GetAllContentTypesParams
): Promise<GetAllContentTypesResponse> {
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
		const endpoint = `/api/v1/content-types${queryString ? `?${queryString}` : ''}`;

		const response = await apiRequest<GetAllContentTypesResponse>(endpoint, {
			method: 'GET',
		});

		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		throw new ApiError('Error al obtener los tipos de contenido', 500);
	}
}

