import { z } from 'zod';

export const createContentSchema = z.object({
  bookCategoryId: z.string().uuid().nullable().optional(),
  contentTypeId: z.string().uuid().nullable().optional(),
  name: z.string().min(1),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  active: z.boolean().optional().default(true),
  thumbnailImg: z.string().nullable().optional(),
  url: z.string().nullable().optional(),
});

export const updateContentSchema = z.object({
  bookCategoryId: z.string().uuid().nullable().optional(),
  contentTypeId: z.string().uuid().nullable().optional(),
  name: z.string().min(1).optional(),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  active: z.boolean().optional(),
  thumbnailImg: z.string().nullable().optional(),
  url: z.string().nullable().optional(),
});

export const getContentQuerySchema = z.object({
  start: z.string().optional(),
  limit: z.string().optional(),
  order: z.string().optional(),
  des: z.string().optional(),
  asc: z.string().optional(),
  where: z.string().optional(),
  search: z.string().optional(),
  id: z.string().uuid().optional(),
  bookCategoryId: z.string().uuid().optional(),
  contentTypeId: z.string().uuid().optional(),
  name: z.string().optional(),
  title: z.string().optional(),
  description: z.string().optional(),
  active: z.string().optional(),
  createdBy: z.string().uuid().optional(),
  updatedBy: z.string().uuid().optional(),
});

export const contentParamsSchema = z.object({
  id: z.string().uuid(),
});

// Presigned URL schemas
export const getContentPresignedUrlSchema = z.object({
  field: z.enum(["thumbnailImg", "url"]),
  filename: z.string().min(1),
  mimeType: z.string().optional(),
  expiresIn: z.number().int().min(60).max(86400).optional(),
});

// Upload schemas (receive file paths)
export const uploadContentSchema = z.object({
  thumbnailImg: z.string().optional(),
  url: z.string().optional(),
}).refine(data => data.thumbnailImg || data.url, {
  message: "At least one of thumbnailImg or url must be provided",
});

// Type inference exports
export type CreateContentInput = z.infer<typeof createContentSchema>;
export type UpdateContentInput = z.infer<typeof updateContentSchema>;
export type GetContentQueryInput = z.infer<typeof getContentQuerySchema>;
export type ContentParamsInput = z.infer<typeof contentParamsSchema>;
export type GetContentPresignedUrlInput = z.infer<typeof getContentPresignedUrlSchema>;
export type UploadContentInput = z.infer<typeof uploadContentSchema>;

