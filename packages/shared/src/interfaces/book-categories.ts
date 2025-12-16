import type { IContent, ICreateContent } from './content.js';

export interface IBookCategory {
  id: string;
  bookId: string | null;
  name: string;
  title: string | null;
  description: string | null;
  timeCreated: Date;
  timeUpdated: Date;
  createdBy: string | null;
  updatedBy: string | null;
  active: boolean;
  coverImg: string | null;
  content?: IContent[];
}

export interface ICreateBookCategory {
  bookId?: string | null;
  name: string;
  title?: string | null;
  description?: string | null;
  active?: boolean;
  coverImg?: string | null;
  createdBy?: string | null;
  updatedBy?: string | null;
  content?: ICreateContent[];
}

export interface IUpdateBookCategory {
  bookId?: string | null;
  name?: string;
  title?: string | null;
  description?: string | null;
  active?: boolean;
  coverImg?: string | null;
  updatedBy?: string | null;
  content?: ICreateContent[];
}

/**
 * Filter interface for book categories
 * All fields are optional and can be used to filter book categories
 */
export interface IBookCategoriesFilters extends Record<string, unknown> {
  /** General search term - searches across name, title, description */
  search?: string;
  /** Filter by category ID (exact match) */
  id?: string;
  /** Filter by book ID */
  bookId?: string;
  /** Filter by name (partial match, case-insensitive) */
  name?: string;
  /** Filter by title (partial match, case-insensitive) */
  title?: string;
  /** Filter by description (partial match, case-insensitive) */
  description?: string;
  /** Filter by active status (exact match) */
  active?: boolean;
  /** Filter by created by user ID */
  createdBy?: string;
  /** Filter by updated by user ID */
  updatedBy?: string;
}

