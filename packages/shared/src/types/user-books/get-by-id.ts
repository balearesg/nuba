import { IUserBook } from '../../interfaces/user-books.js';

export interface IGetUserBookByIdInput {
  id: string;
}

export interface IGetUserBookByIdOutput {
  status: boolean;
  data: IUserBook;
}

