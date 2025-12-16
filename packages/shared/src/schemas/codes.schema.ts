import { z } from 'zod';

export const createCodeSchema = z.object({
  code: z.string().min(1),
  userId: z.string().uuid().nullable().optional(),
});

export const getCodesQuerySchema = z.object({
  start: z.string().optional(),
  limit: z.string().optional(),
  order: z.string().optional(),
  des: z.string().optional(),
  asc: z.string().optional(),
  where: z.string().optional(),
  search: z.string().optional(),
  id: z.string().uuid().optional(),
  code: z.string().optional(),
  userId: z.string().uuid().optional(),
});

export const codesParamsSchema = z.object({
  id: z.string().uuid(),
});

// Type inference exports
export type CreateCodeInput = z.infer<typeof createCodeSchema>;
export type GetCodesQueryInput = z.infer<typeof getCodesQuerySchema>;
export type CodesParamsInput = z.infer<typeof codesParamsSchema>;

