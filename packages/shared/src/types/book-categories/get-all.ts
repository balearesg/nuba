import { IBookCategory, IBookCategoriesFilters } from '../../interfaces/book-categories.js';
import { IPaginatedResponse } from '@balearesg/jad-shared';

export interface IGetBookCategoriesQueryParams extends IBookCategoriesFilters {
  start?: string;
  limit?: string;
  order?: string;
  asc?: string;
  des?: string;
}

export interface IGetBookCategoriesOutput extends IPaginatedResponse<IBookCategory> {}

