import { z } from 'zod';

const starRating = z.number().int().min(1, 'Rating is required').max(5);

// ── Create Appraisal ────────────────────────────────────
export const createAppraisalSchema = z.object({
  listingId: z.string().uuid('Invalid listing ID'),
  exteriorScore: starRating,
  interiorScore: starRating,
  mechanicalScore: starRating,
  estimatedValue: z
    .string()
    .min(1, 'Estimated value is required')
    .regex(/^\d+$/, 'Value must be a number'),
  notes: z.string().max(500, 'Notes must be 500 characters or less').optional(),
});

export type CreateAppraisalInput = z.infer<typeof createAppraisalSchema>;
