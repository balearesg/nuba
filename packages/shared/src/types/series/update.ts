import { ISeries, IUpdateSeries } from '../../interfaces/series.js';

export interface IUpdateSeriesInput extends IUpdateSeries {}

export interface IUpdateSeriesOutput {
  status: boolean;
  data: ISeries;
}

