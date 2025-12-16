import { IContent, ICreateContent } from '../../interfaces/content.js';

export interface ICreateContentInput extends ICreateContent {}

export interface ICreateContentOutput {
  status: boolean;
  data: IContent;
}

