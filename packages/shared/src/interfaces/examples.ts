export interface Iexamples {
  id: string;
  name: string;
  legalName: string;
  phone: string | null;
  email: string | null;
  taxId: string | null;
  address: string | null;
  active: boolean;
  timeCreated: Date;
  timeUpdated?: Date | null;
  userCode: string | null;
}

export interface ICreateexamples {
  name: string;
  legalName: string;
  phone?: string | null;
  email?: string | null;
  taxId?: string | null;
  address?: string | null;
  active?: boolean;
  timeCreated: Date;
  timeUpdated?: Date | null;
  userCode?: string | null;
}

export interface IUpdateexamples {
  name?: string;
  legalName?: string;
  phone?: string | null;
  email?: string | null;
  taxId?: string | null;
  address?: string | null;
  active?: boolean;
  timeCreated: Date;
  timeUpdated?: Date | null;
  userCode?: string | null;
}

/**
 * Filter interface for examples
 * All fields are optional and can be used to filter examples
 */
export interface IexamplesFilters extends Record<string, unknown> {
  /** General search term - searches across name, legalName, email, phone, taxId */
  search?: string;
  /** Filter by example ID (exact match) */
  id?: string;
  /** Filter by name (partial match, case-insensitive) */
  name?: string;
  /** Filter by legal name (partial match, case-insensitive) */
  legalName?: string;
  /** Filter by phone (partial match, case-insensitive) */
  phone?: string;
  /** Filter by email (partial match, case-insensitive) */
  email?: string;
  /** Filter by tax ID (partial match, case-insensitive) */
  taxId?: string;
  /** Filter by address (partial match, case-insensitive) */
  address?: string;
  /** Filter by active status (exact match) */
  active?: boolean;
  /** Filter by user code (partial match, case-insensitive) */
  userCode?: string;
}
