/**
 * Type definitions for the Nuba web application
 * These interfaces were extracted from @nuba/shared and @balearesg/jad-shared to remove external dependencies
 */

// ============================================================================
// User Interfaces
// ============================================================================

export interface IUsers {
  id: string;
  email: string | null;
  names: string | null;
  lastNames?: string | null;
  active: boolean;
  appId?: string | null;
  profileImg?: string | null;
  timeCreated?: Date;
  timeUpdated?: Date | null;
  createdBy?: string | null;
  updatedBy?: string | null;
  [key: string]: unknown; // Allow additional properties
}

// ============================================================================
// Content Interfaces
// ============================================================================

export interface IContent {
  id: string;
  bookCategoryId: string | null;
  type: string | null;
  title: string | null;
  description: string | null;
  timeCreated: Date;
  timeUpdated: Date;
  createdBy: string | null;
  updatedBy: string | null;
  active: boolean;
  thumbnailImg: string | null;
  url: string | null;
}

export interface ICreateContent {
  bookCategoryId?: string | null;
  type?: string | null;
  title?: string | null;
  description?: string | null;
  active?: boolean;
  thumbnailImg?: string | null;
  url?: string | null;
  createdBy?: string | null;
  updatedBy?: string | null;
}

// ============================================================================
// Book Category Interfaces
// ============================================================================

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

// ============================================================================
// Book Interfaces
// ============================================================================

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

// ============================================================================
// User Book Interfaces
// ============================================================================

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

