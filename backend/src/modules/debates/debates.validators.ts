import { z } from "zod";

export const createDebateSchema = z.object({
  topic: z.string().min(5, "Topic must be at least 5 characters").max(300),
  userStance: z.enum(["FOR", "AGAINST"]),
  personality: z.enum(["PROFESSOR", "LAWYER", "DEVILS_ADVOCATE", "SOCRATIC"]),
  difficulty: z.enum(["BEGINNER", "INTERMEDIATE", "EXPERT"]),
});

export const listDebatesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(10),
});

export type CreateDebateInput = z.infer<typeof createDebateSchema>;
