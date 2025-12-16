/**
 * Example: Product types
 * 
 * This is an example of how to define endpoint types for your custom entities.
 * Replace 'Product' with your actual entity name and update the interfaces accordingly.
 * 
 * Types should be organized by entity, with separate files for each endpoint:
 * - create.ts: ICreate{Entity}Input, ICreate{Entity}Output
 * - get-all.ts: IGetAll{Entity}Input, IGetAll{Entity}Output
 * - get-by-id.ts: IGetById{Entity}Input, IGetById{Entity}Output
 * - update.ts: IUpdate{Entity}Input, IUpdate{Entity}Output
 * - delete.ts: IDelete{Entity}Input, IDelete{Entity}Output
 */

// Example: Create Product endpoint types
// Replace IProducts and ICreateProducts with your actual interfaces
// import { IProducts, ICreateProducts } from '@balearesg/jad-shared';

export interface ICreateProductsInput {
  name: string;
  description?: string;
  price: number;
  // Add your product fields here
}

export interface ICreateProductsOutput {
  success: boolean;
  data: {
    id: string;
    name: string;
    description?: string;
    price: number;
    // Add your product fields here
  };
}

