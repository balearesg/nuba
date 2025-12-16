import { ISeries, ISeriesFilters } from '../../interfaces/series.js';
import { IPaginatedResponse } from '@balearesg/jad-shared';

export interface IGetSeriesQueryParams extends ISeriesFilters {
  start?: string;
  limit?: string;
  order?: string;
  asc?: string;
  des?: string;
}

export interface IGetSeriesOutput extends IPaginatedResponse<ISeries> {}

