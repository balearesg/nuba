import { IBook, ICreateBook, IUpdateBook, IBooksFilters } from '../books.js';
import { IPagination } from '@balearesg/jad-shared';

export interface IBooksRepository {
  findById(id: string, includeRelations?: boolean): Promise<IBook | null>;
  findMany(filters: IBooksFilters, pagination: IPagination, includeRelations?: boolean): Promise<IBook[]>;
  create(data: ICreateBook): Promise<IBook>;
  update(id: string, data: IUpdateBook): Promise<IBook>;
  softDelete(id: string): Promise<void>;
  count(filters: IBooksFilters): Promise<number>;
}

