import { IBook, IUpdateBook } from '../../interfaces/books.js';

export interface IUpdateBookInput extends IUpdateBook {}

export interface IUpdateBookOutput {
  status: boolean;
  data: IBook;
}

