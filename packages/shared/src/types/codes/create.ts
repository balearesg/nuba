import { ICode, ICreateCode } from '../../interfaces/codes.js';

export interface ICreateCodeInput extends ICreateCode {}

export interface ICreateCodeOutput {
  status: boolean;
  data: ICode;
}

