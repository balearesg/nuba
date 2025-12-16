import { ICategory, ICreateCategory, IUpdateCategory, ICategoryFilters } from '../categories.js';
import { IPagination } from '@balearesg/jad-shared';

export interface ICategoriesRepository {
  findById(id: string): Promise<ICategory | null>;
  findMany(filters: ICategoryFilters, pagination: IPagination): Promise<ICategory[]>;
  create(data: ICreateCategory): Promise<ICategory>;
  update(id: string, data: IUpdateCategory): Promise<ICategory>;
  softDelete(id: string): Promise<void>;
  count(filters: ICategoryFilters): Promise<number>;
}

