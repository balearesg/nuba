import { IUserBook, ICreateUserBook } from '../../interfaces/user-books.js';

export interface ICreateUserBookInput {
  code: string;
}

export interface ICreateUserBookOutput {
  status: boolean;
  data: IUserBook;
  message?: string;
}

