import { z } from 'zod';

export const createUserBookSchema = z.object({
  code: z.string().min(1),
});

export const getUserBooksQuerySchema = z.object({
  start: z.string().optional(),
  limit: z.string().optional(),
  order: z.string().optional(),
  des: z.string().optional(),
  asc: z.string().optional(),
  where: z.string().optional(),
  search: z.string().optional(),
  id: z.string().uuid().optional(),
  userId: z.string().uuid().optional(),
  bookId: z.string().uuid().optional(),
  codeId: z.string().uuid().optional(),
});

export const userBooksParamsSchema = z.object({
  id: z.string().uuid(),
});

// Type inference exports
export type CreateUserBookInput = z.infer<typeof createUserBookSchema>;
export type GetUserBooksQueryInput = z.infer<typeof getUserBooksQuerySchema>;
export type UserBooksParamsInput = z.infer<typeof userBooksParamsSchema>;

