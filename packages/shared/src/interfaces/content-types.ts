export interface IContentType {
  id: string;
  name: string;
  timeCreated: Date;
  timeUpdated: Date;
  createdBy: string | null;
  updatedBy: string | null;
}

/**
 * Filter interface for content types
 * All fields are optional and can be used to filter content types
 */
export interface IContentTypesFilters extends Record<string, unknown> {
  /** General search term - searches across name */
  search?: string;
  /** Filter by content type ID (exact match) */
  id?: string;
  /** Filter by name (partial match, case-insensitive) */
  name?: string;
  /** Filter by created by user ID */
  createdBy?: string;
  /** Filter by updated by user ID */
  updatedBy?: string;
}

