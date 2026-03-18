import { z } from 'zod';

// ── Rate Seller ─────────────────────────────────────────
export const rateSellerSchema = z.object({
  sellerId: z.string().uuid('Invalid seller ID'),
  ratings: z.object({
    communication: z.number().int().min(1).max(5),
    vehicleAccuracy: z.number().int().min(1).max(5),
    shippingDelivery: z.number().int().min(1).max(5),
    documentationSpeed: z.number().int().min(1).max(5),
    overallExperience: z.number().int().min(1).max(5),
  }),
  reviewText: z.string().max(500, 'Review must be 500 characters or less').optional(),
});

export type RateSellerInput = z.infer<typeof rateSellerSchema>;
