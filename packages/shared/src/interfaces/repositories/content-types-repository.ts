import { IContentType, IContentTypesFilters } from '../content-types.js';
import { IPagination } from '@balearesg/jad-shared';

export interface IContentTypesRepository {
  findMany(filters: IContentTypesFilters, pagination: IPagination): Promise<IContentType[]>;
  count(filters: IContentTypesFilters): Promise<number>;
}

