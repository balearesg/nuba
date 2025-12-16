import { ICode } from '../../interfaces/codes.js';

export interface IGetCodeByIdInput {
  id: string;
}

export interface IGetCodeByIdOutput {
  status: boolean;
  data: ICode;
}

