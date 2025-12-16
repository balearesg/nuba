import { IContent, IUpdateContent } from '../../interfaces/content.js';

export interface IUpdateContentInput extends IUpdateContent {}

export interface IUpdateContentOutput {
  status: boolean;
  data: IContent;
}

