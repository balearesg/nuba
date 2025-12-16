import { IBookCategory, ICreateBookCategory } from '../../interfaces/book-categories.js';

export interface ICreateBookCategoryInput extends ICreateBookCategory {}

export interface ICreateBookCategoryOutput {
  status: boolean;
  data: IBookCategory;
}

