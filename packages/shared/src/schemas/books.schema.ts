import { z } from 'zod';

export const createBookSchema = z.object({
  seriesId: z.string().uuid().nullable().optional(),
  name: z.string().min(1),
  description: z.string().nullable().optional(),
  active: z.coerce.boolean().optional().default(true),
  coverImg: z.string().nullable().optional(),
  categoryIds: z.array(z.string().uuid()).optional(),
  santillanaId: z.string().nullable().optional(),
});

export const updateBookSchema = z.object({
  seriesId: z.string().uuid().nullable().optional(),
  name: z.string().min(1).optional(),
  description: z.string().nullable().optional(),
  active: z.coerce.boolean().optional(),
  coverImg: z.string().nullable().optional(),
  categoryIds: z.array(z.string().uuid()).optional(),
  santillanaId: z.string().nullable().optional(),
});

export const getBooksQuerySchema = z.object({
  start: z.string().optional(),
  limit: z.string().optional(),
  order: z.string().optional(),
  des: z.string().optional(),
  asc: z.string().optional(),
  where: z.string().optional(),
  search: z.string().optional(),
  id: z.string().uuid().optional(),
  seriesId: z.string().uuid().optional(),
  name: z.string().optional(),
  description: z.string().optional(),
  active: z.string().optional(),
  createdBy: z.string().uuid().optional(),
  updatedBy: z.string().uuid().optional(),
  santillanaId: z.string().optional(),
});

export const booksParamsSchema = z.object({
  id: z.string().uuid(),
});

export const bookCategoryContentParamsSchema = z.object({
  id: z.string().uuid(),
  bookCategoriesId: z.string().uuid(),
  contentId: z.string().uuid(),
});

export const bookCategoryParamsSchema = z.object({
  id: z.string().uuid(),
  bookCategoriesId: z.string().uuid(),
});

// Presigned URL schemas
export const getBookCoverPresignedUrlSchema = z.object({
  filename: z.string().min(1),
  mimeType: z.string().optional(),
  expiresIn: z.number().int().min(60).max(86400).optional(),
});

// Upload schemas (receive file paths)
export const uploadBookCoverSchema = z.object({
  coverImg: z.string().min(1),
});

// Type inference exports
export type CreateBookInput = z.infer<typeof createBookSchema>;
export type UpdateBookInput = z.infer<typeof updateBookSchema>;
export type GetBooksQueryInput = z.infer<typeof getBooksQuerySchema>;
export type BooksParamsInput = z.infer<typeof booksParamsSchema>;
export type BookCategoryContentParamsInput = z.infer<typeof bookCategoryContentParamsSchema>;
export type BookCategoryParamsInput = z.infer<typeof bookCategoryParamsSchema>;
export type GetBookCoverPresignedUrlInput = z.infer<typeof getBookCoverPresignedUrlSchema>;
export type UploadBookCoverInput = z.infer<typeof uploadBookCoverSchema>;

