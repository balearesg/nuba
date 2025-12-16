import { IBook } from './books.js';

export interface IUserBook {
  id: string;
  userId: string | null;
  bookId: string | null;
  codeId: string | null;
  timeCreated: Date;
  timeUpdated: Date;
  createdBy: string | null;
  updatedBy: string | null;
  book?: IBook | null;
}

export interface ICreateUserBook {
  userId?: string | null;
  bookId?: string | null;
  codeId?: string | null;
  createdBy?: string | null;
  updatedBy?: string | null;
}

/**
 * Filter interface for user-books
 * All fields are optional and can be used to filter user-books
 */
export interface IUserBooksFilters extends Record<string, unknown> {
  /** General search term */
  search?: string;
  /** Filter by user-book ID (exact match) */
  id?: string;
  /** Filter by user ID */
  userId?: string;
  /** Filter by book ID */
  bookId?: string;
  /** Filter by code ID */
  codeId?: string;
}

