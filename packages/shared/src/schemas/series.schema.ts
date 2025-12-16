import { z } from 'zod';

export const createSeriesSchema = z.object({
  name: z.string().min(1),
  active: z.boolean().optional().default(true),
  coverImg: z.string().nullable().optional(),
  santillanaId: z.string().nullable().optional(),
});

export const updateSeriesSchema = z.object({
  name: z.string().min(1).optional(),
  active: z.boolean().optional(),
  coverImg: z.string().nullable().optional(),
  santillanaId: z.string().nullable().optional(),
});

export const getSeriesQuerySchema = z.object({
  start: z.string().optional(),
  limit: z.string().optional(),
  order: z.string().optional(),
  des: z.string().optional(),
  asc: z.string().optional(),
  where: z.string().optional(),
  search: z.string().optional(),
  name: z.string().optional(),
  active: z.string().optional(),
  createdBy: z.string().uuid().optional(),
  updatedBy: z.string().uuid().optional(),
  santillanaId: z.string().optional(),
});

export const seriesParamsSchema = z.object({
  id: z.string().uuid(),
});

// Presigned URL schemas
export const getSeriesCoverPresignedUrlSchema = z.object({
  filename: z.string().min(1),
  mimeType: z.string().optional(),
  expiresIn: z.number().int().min(60).max(86400).optional(),
});

// Upload schemas (receive file paths)
export const uploadSeriesCoverSchema = z.object({
  coverImg: z.string().min(1),
});

// Type inference exports
export type CreateSeriesInput = z.infer<typeof createSeriesSchema>;
export type UpdateSeriesInput = z.infer<typeof updateSeriesSchema>;
export type GetSeriesQueryInput = z.infer<typeof getSeriesQuerySchema>;
export type SeriesParamsInput = z.infer<typeof seriesParamsSchema>;
export type GetSeriesCoverPresignedUrlInput = z.infer<typeof getSeriesCoverPresignedUrlSchema>;
export type UploadSeriesCoverInput = z.infer<typeof uploadSeriesCoverSchema>;

