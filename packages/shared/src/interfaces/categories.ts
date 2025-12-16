export interface ICategory {
  id: string;
  title: string | null;
  description: string | null;
  timeCreated: Date;
  timeUpdated: Date;
  createdBy: string | null;
  updatedBy: string | null;
  active: boolean;
  coverImg: string | null;
}

export interface ICreateCategory {
  title?: string | null;
  description?: string | null;
  active?: boolean;
  coverImg?: string | null;
  createdBy?: string | null;
  updatedBy?: string | null;
}

export interface IUpdateCategory {
  title?: string | null;
  description?: string | null;
  active?: boolean;
  coverImg?: string | null;
  updatedBy?: string | null;
}

/**
 * Filter interface for categories
 * All fields are optional and can be used to filter categories
 */
export interface ICategoryFilters extends Record<string, unknown> {
  /** General search term - searches across title, description */
  search?: string;
  /** Filter by category ID (exact match) */
  id?: string;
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

