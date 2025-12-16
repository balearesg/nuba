import { IUserBook, IUserBooksFilters } from '../../interfaces/user-books.js';
import { IPaginatedResponse } from '@balearesg/jad-shared';

export interface IGetAllUserBooksInput extends IUserBooksFilters {
  page?: number;
  limit?: number;
  skip?: number;
  sort?: string;
}

export interface IGetAllUserBooksOutput extends IPaginatedResponse<IUserBook> {}

