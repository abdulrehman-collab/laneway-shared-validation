import { z } from 'zod';

// ── Search Query ────────────────────────────────────────
export const searchQuerySchema = z.object({
  query: z.string().max(200, 'Search query too long').optional(),
});

export type SearchQueryInput = z.infer<typeof searchQuerySchema>;

// ── Search Filters ──────────────────────────────────────
export const searchFiltersSchema = z.object({
  listingType: z.enum(['All', 'Auction', 'Fixed Price']).default('All'),
  priceMin: z.string().regex(/^\d*$/, 'Must be a number').optional(),
  priceMax: z.string().regex(/^\d*$/, 'Must be a number').optional(),
  mileageMin: z.string().regex(/^\d*$/, 'Must be a number').optional(),
  mileageMax: z.string().regex(/^\d*$/, 'Must be a number').optional(),
  colors: z.array(z.string()).default([]),
  transmission: z.enum(['All', 'Automatic', 'Manual']).default('All'),
});

export type SearchFiltersInput = z.infer<typeof searchFiltersSchema>;
