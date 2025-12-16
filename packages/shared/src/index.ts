/**
 * Shared - Public API
 * 
 * Shared TypeScript types, interfaces, schemas, and utilities.
 * This package extends and re-exports types from @balearesg/jad-shared.
 */

// Re-export zod from @balearesg/jad-shared (available transitively)
export * from 'zod';

// Re-export base types from @balearesg/jad-shared
export type {
  IPagination,
  IPaginatedResponse,
  IStandardPaginatedResponse,
} from '@balearesg/jad-shared';

// Local interfaces
export * from './interfaces/index.js';

// Local schemas
export * from './schemas/index.js';

// Local types
export * from './types/index.js';
