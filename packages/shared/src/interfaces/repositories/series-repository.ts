import { ISeries, ICreateSeries, IUpdateSeries, ISeriesFilters } from '../series.js';
import { IPagination } from '@balearesg/jad-shared';

export interface ISeriesRepository {
  findById(id: string): Promise<ISeries | null>;
  findMany(filters: ISeriesFilters, pagination: IPagination): Promise<ISeries[]>;
  create(data: ICreateSeries): Promise<ISeries>;
  update(id: string, data: IUpdateSeries): Promise<ISeries>;
  softDelete(id: string): Promise<void>;
  count(filters: ISeriesFilters): Promise<number>;
}

