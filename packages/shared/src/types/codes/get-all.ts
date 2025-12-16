import { ICode, ICodesFilters } from '../../interfaces/codes.js';
import { IPaginatedResponse } from '@balearesg/jad-shared';

export interface IGetAllCodesInput extends ICodesFilters {
  page?: number;
  limit?: number;
  skip?: number;
  sort?: string;
}

export interface IGetAllCodesOutput extends IPaginatedResponse<ICode> {}

