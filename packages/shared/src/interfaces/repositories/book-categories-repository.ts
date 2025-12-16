import { IBookCategory, ICreateBookCategory, IUpdateBookCategory, IBookCategoriesFilters } from '../book-categories.js';
import { IPagination } from '@balearesg/jad-shared';

export interface IBookCategoriesRepository {
  findById(id: string, includeRelations?: boolean): Promise<IBookCategory | null>;
  findMany(filters: IBookCategoriesFilters, pagination: IPagination, includeRelations?: boolean): Promise<IBookCategory[]>;
  create(data: ICreateBookCategory): Promise<IBookCategory>;
  update(id: string, data: IUpdateBookCategory): Promise<IBookCategory>;
  softDelete(id: string): Promise<void>;
  count(filters: IBookCategoriesFilters): Promise<number>;
}

