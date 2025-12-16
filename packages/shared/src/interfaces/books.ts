import type { IBookCategory } from './book-categories.js';

export interface IBook {
  id: string;
  seriesId: string | null;
  seriesName?: string | null;
  name: string;
  description: string | null;
  timeCreated: Date;
  timeUpdated: Date;
  createdBy: string | null;
  updatedBy: string | null;
  active: boolean;
  coverImg: string | null;
  santillanaId: string | null;
  bookCategories?: IBookCategory[];
}

export interface ICreateBook {
  seriesId?: string | null;
  name: string;
  description?: string | null;
  active?: boolean;
  coverImg?: string | null;
  createdBy?: string | null;
  updatedBy?: string | null;
  santillanaId?: string | null;
}

export interface IUpdateBook {
  seriesId?: string | null;
  name?: string;
  description?: string | null;
  active?: boolean;
  coverImg?: string | null;
  updatedBy?: string | null;
  santillanaId?: string | null;
}

/**
 * Filter interface for books
 * All fields are optional and can be used to filter books
 */
export interface IBooksFilters extends Record<string, unknown> {
  /** General search term - searches across name, description */
  search?: string;
  /** Filter by book ID (exact match) */
  id?: string;
  /** Filter by series ID */
  seriesId?: string;
  /** Filter by name (partial match, case-insensitive) */
  name?: string;
  /** Filter by description (partial match, case-insensitive) */
  description?: string;
  /** Filter by active status (exact match) */
  active?: boolean;
  /** Filter by created by user ID */
  createdBy?: string;
  /** Filter by updated by user ID */
  updatedBy?: string;
  /** Filter by Santillana ID (exact match) */
  santillanaId?: string;
}

