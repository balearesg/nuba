export interface ISeries {
  id: string;
  name: string;
  timeCreated: Date;
  timeUpdated: Date;
  createdBy: string | null;
  updatedBy: string | null;
  active: boolean;
  coverImg: string | null;
  santillanaId: string | null;
}

export interface ICreateSeries {
  name: string;
  active?: boolean;
  coverImg?: string | null;
  createdBy?: string | null;
  updatedBy?: string | null;
  santillanaId?: string | null;
}

export interface IUpdateSeries {
  name?: string;
  active?: boolean;
  coverImg?: string | null;
  updatedBy?: string | null;
  santillanaId?: string | null;
}

/**
 * Filter interface for series
 * All fields are optional and can be used to filter series
 */
export interface ISeriesFilters extends Record<string, unknown> {
  /** General search term - searches across name */
  search?: string;
  /** Filter by series ID (exact match) */
  id?: string;
  /** Filter by name (partial match, case-insensitive) */
  name?: string;
  /** Filter by active status (exact match) */
  active?: boolean;
  /** Filter by created by user ID */
  createdBy?: string;
  /** Filter by updated by user ID */
  updatedBy?: string;
  /** Filter by Santillana ID (exact match) */
  santillanaId?: string;
}

