import { IBookCategory } from '../../interfaces/book-categories.js';

export interface IGetBookCategoryByIdOutput {
  status: boolean;
  data: IBookCategory;
}

