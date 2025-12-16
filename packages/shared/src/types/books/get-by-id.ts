import { IBook } from '../../interfaces/books.js';

export interface IGetBookByIdOutput {
  status: boolean;
  data: IBook;
}

