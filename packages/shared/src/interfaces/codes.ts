export interface ICode {
  id: string;
  code: string;
  userId: string | null;
  timeCreated: Date;
  timeUpdated: Date;
  createdBy: string | null;
  updatedBy: string | null;
}

export interface ICreateCode {
  code: string;
  userId?: string | null;
  createdBy?: string | null;
  updatedBy?: string | null;
}

/**
 * Filter interface for codes
 * All fields are optional and can be used to filter codes
 */
export interface ICodesFilters extends Record<string, unknown> {
  /** General search term - searches across code */
  search?: string;
  /** Filter by code ID (exact match) */
  id?: string;
  /** Filter by code (partial match, case-insensitive) */
  code?: string;
  /** Filter by user ID */
  userId?: string;
}

