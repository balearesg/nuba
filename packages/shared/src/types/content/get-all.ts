import { IContent, IContentFilters } from '../../interfaces/content.js';
import { IPaginatedResponse } from '@balearesg/jad-shared';

export interface IGetContentQueryParams extends IContentFilters {
  start?: string;
  limit?: string;
  order?: string;
  asc?: string;
  des?: string;
}

export interface IGetContentOutput extends IPaginatedResponse<IContent> {}

