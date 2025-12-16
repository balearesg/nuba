import { z } from 'zod';

// Helper to convert string/boolean to boolean
const booleanFromString = z.preprocess(
  (val) => {
    if (typeof val === 'boolean') return val;
    if (typeof val === 'string') {
      if (val === 'true' || val === '1') return true;
      if (val === 'false' || val === '0') return false;
    }
    return val;
  },
  z.boolean()
);

export const createCategorySchema = z.object({
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  active: booleanFromString.optional().default(true),
  coverImg: z.string().nullable().optional(),
});

export const updateCategorySchema = z.object({
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  active: booleanFromString.optional(),
  coverImg: z.string().nullable().optional(),
});

export const getCategoriesQuerySchema = z.object({
  start: z.string().optional(),
  limit: z.string().optional(),
  order: z.string().optional(),
  des: z.string().optional(),
  asc: z.string().optional(),
  where: z.string().optional(),
  search: z.string().optional(),
  id: z.string().uuid().optional(),
  title: z.string().optional(),
  description: z.string().optional(),
  active: z.string().optional(),
  createdBy: z.string().uuid().optional(),
  updatedBy: z.string().uuid().optional(),
});

export const categoriesParamsSchema = z.object({
  id: z.string().uuid(),
});

// Presigned URL schemas
export const getCategoryCoverPresignedUrlSchema = z.object({
  filename: z.string().min(1),
  mimeType: z.string().optional(),
  expiresIn: z.number().int().min(60).max(86400).optional(),
});

// Upload schemas (receive file paths)
export const uploadCategoryCoverSchema = z.object({
  coverImg: z.string().min(1),
});

// Type inference exports
export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
export type GetCategoriesQueryInput = z.infer<typeof getCategoriesQuerySchema>;
export type CategoriesParamsInput = z.infer<typeof categoriesParamsSchema>;
export type GetCategoryCoverPresignedUrlInput = z.infer<typeof getCategoryCoverPresignedUrlSchema>;
export type UploadCategoryCoverInput = z.infer<typeof uploadCategoryCoverSchema>;

