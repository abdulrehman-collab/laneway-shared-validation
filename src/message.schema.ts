import { z } from 'zod';

// ── Send Message ────────────────────────────────────────
export const sendMessageSchema = z.object({
  conversationId: z.string().uuid('Invalid conversation ID'),
  text: z
    .string()
    .min(1, 'Message cannot be empty')
    .max(1000, 'Message must be 1000 characters or less'),
});

export type SendMessageInput = z.infer<typeof sendMessageSchema>;
