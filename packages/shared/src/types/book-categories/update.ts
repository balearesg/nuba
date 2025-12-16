import { IBookCategory, IUpdateBookCategory } from '../../interfaces/book-categories.js';

export interface IUpdateBookCategoryInput extends IUpdateBookCategory {}

export interface IUpdateBookCategoryOutput {
  status: boolean;
  data: IBookCategory;
}

