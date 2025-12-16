import { IBook, IBooksFilters } from '../../interfaces/books.js';
import { IPaginatedResponse } from '@balearesg/jad-shared';

export interface IGetBooksQueryParams extends IBooksFilters {
  start?: string;
  limit?: string;
  order?: string;
  asc?: string;
  des?: string;
}

export interface IGetBooksOutput extends IPaginatedResponse<IBook> {}

