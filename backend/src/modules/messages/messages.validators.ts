import { z } from "zod";

export const createMessageSchema = z.object({
  content: z.string().min(3, "Argument must be at least 3 characters").max(3000),
});

export type CreateMessageInput = z.infer<typeof createMessageSchema>;
