import { z } from 'zod';

export const createexampleSchema = z.object({
  name: z.string().min(1),
  legalName: z.string().min(1),
  phone: z.string().nullable().optional(),
  email: z.string().email().nullable().optional(),
  taxId: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  active: z.boolean().optional(),
  userCode: z.string().nullable().optional(),
});

export const updateexampleSchema = z.object({
  name: z.string().min(1).optional(),
  legalName: z.string().min(1).optional(),
  phone: z.string().nullable().optional(),
  email: z.string().email().nullable().optional(),
  taxId: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  active: z.boolean().optional(),
  userCode: z.string().nullable().optional(),
});

export const getexamplesQuerySchema = z.object({
  start: z.string().optional(),
  limit: z.string().optional(),
  order: z.string().optional(),
  des: z.string().optional(),
  asc: z.string().optional(),
  where: z.string().optional(),
  search: z.string().optional(),
  email: z.string().optional(),
  taxId: z.string().optional(),
  active: z.string().optional(),
  userCode: z.string().optional(),
});

export const exampleParamsSchema = z.object({
  id: z.string().uuid(),
});

// Type inference exports
export type CreateexampleInput = z.infer<typeof createexampleSchema>;
export type UpdateexampleInput = z.infer<typeof updateexampleSchema>;
export type GetexamplesQueryInput = z.infer<typeof getexamplesQuerySchema>;
export type exampleParamsInput = z.infer<typeof exampleParamsSchema>;

