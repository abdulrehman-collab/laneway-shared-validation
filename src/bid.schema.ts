import { z } from 'zod';

// ── Place Bid ───────────────────────────────────────────
export const placeBidSchema = z.object({
  listingId: z.string().uuid('Invalid listing ID'),
  amount: z.number().positive('Bid amount must be greater than zero'),
});

export type PlaceBidInput = z.infer<typeof placeBidSchema>;

// ── Accept / Reject Bid ─────────────────────────────────
export const bidActionSchema = z.object({
  bidId: z.string().uuid('Invalid bid ID'),
  action: z.enum(['accept', 'reject']),
});

export type BidActionInput = z.infer<typeof bidActionSchema>;
