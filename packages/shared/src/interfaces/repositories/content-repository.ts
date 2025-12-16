import { IContent, ICreateContent, IUpdateContent, IContentFilters } from '../content.js';
import { IPagination } from '@balearesg/jad-shared';

export interface IContentRepository {
  findById(id: string): Promise<IContent | null>;
  findMany(filters: IContentFilters, pagination: IPagination): Promise<IContent[]>;
  create(data: ICreateContent): Promise<IContent>;
  update(id: string, data: IUpdateContent): Promise<IContent>;
  softDelete(id: string): Promise<void>;
  count(filters: IContentFilters): Promise<number>;
}

