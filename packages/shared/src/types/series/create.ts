import { ISeries, ICreateSeries } from '../../interfaces/series.js';

export interface ICreateSeriesInput extends ICreateSeries {}

export interface ICreateSeriesOutput {
  status: boolean;
  data: ISeries;
}

