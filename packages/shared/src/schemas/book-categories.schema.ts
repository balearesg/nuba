import { z } from 'zod';

const createContentItemSchema = z.object({
  contentTypeId: z.string().uuid().nullable().optional(),
  name: z.string().min(1),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  active: z.boolean().optional().default(true),
  thumbnailImg: z.string().nullable().optional(),
  url: z.string().nullable().optional(),
});

export const createBookCategorySchema = z.object({
  bookId: z.string().uuid().nullable().optional(),
  name: z.string().min(1),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  active: z.boolean().optional().default(true),
  coverImg: z.string().nullable().optional(),
  content: z.array(createContentItemSchema).optional(),
});

export const updateBookCategorySchema = z.object({
  bookId: z.string().uuid().nullable().optional(),
  name: z.string().min(1).optional(),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  active: z.boolean().optional(),
  coverImg: z.string().nullable().optional(),
  content: z.array(createContentItemSchema).optional(),
});

export const getBookCategoriesQuerySchema = z.object({
  start: z.string().optional(),
  limit: z.string().optional(),
  order: z.string().optional(),
  des: z.string().optional(),
  asc: z.string().optional(),
  where: z.string().optional(),
  search: z.string().optional(),
  id: z.string().uuid().optional(),
  bookId: z.string().uuid().optional(),
  name: z.string().optional(),
  title: z.string().optional(),
  description: z.string().optional(),
  active: z.string().optional(),
  createdBy: z.string().uuid().optional(),
  updatedBy: z.string().uuid().optional(),
});

export const bookCategoriesParamsSchema = z.object({
  id: z.string().uuid(),
});

// Type inference exports
export type CreateBookCategoryInput = z.infer<typeof createBookCategorySchema>;
export type UpdateBookCategoryInput = z.infer<typeof updateBookCategorySchema>;
export type GetBookCategoriesQueryInput = z.infer<typeof getBookCategoriesQuerySchema>;
export type BookCategoriesParamsInput = z.infer<typeof bookCategoriesParamsSchema>;

