export interface IContent {
  id: string;
  bookCategoryId: string | null;
  contentTypeId: string | null;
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
  contentTypeId?: string | null;
  title?: string | null;
  description?: string | null;
  active?: boolean;
  thumbnailImg?: string | null;
  url?: string | null;
  createdBy?: string | null;
  updatedBy?: string | null;
}

export interface IUpdateContent {
  bookCategoryId?: string | null;
  contentTypeId?: string | null;
  title?: string | null;
  description?: string | null;
  active?: boolean;
  thumbnailImg?: string | null;
  url?: string | null;
  updatedBy?: string | null;
}

/**
 * Filter interface for content
 * All fields are optional and can be used to filter content
 */
export interface IContentFilters extends Record<string, unknown> {
  /** General search term - searches across title, description */
  search?: string;
  /** Filter by content ID (exact match) */
  id?: string;
  /** Filter by book category ID */
  bookCategoryId?: string;
  /** Filter by content type ID */
  contentTypeId?: string;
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

