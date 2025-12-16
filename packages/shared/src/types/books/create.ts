import { IBook, ICreateBook } from '../../interfaces/books.js';

export interface ICreateBookInput extends ICreateBook {}

export interface ICreateBookOutput {
  status: boolean;
  data: IBook;
}

