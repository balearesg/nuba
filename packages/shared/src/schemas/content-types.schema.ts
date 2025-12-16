import { z } from 'zod';

export const getContentTypesQuerySchema = z.object({
  start: z.string().optional(),
  limit: z.string().optional(),
  order: z.string().optional(),
  des: z.string().optional(),
  asc: z.string().optional(),
  where: z.string().optional(),
  search: z.string().optional(),
  id: z.string().uuid().optional(),
  name: z.string().optional(),
  createdBy: z.string().uuid().optional(),
  updatedBy: z.string().uuid().optional(),
});

// Type inference exports
export type GetContentTypesQueryInput = z.infer<typeof getContentTypesQuerySchema>;

