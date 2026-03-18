import { z } from 'zod';

// ── Enums ────────────────────────────────────────────────
export const vehicleColorEnum = z.enum([
  'White', 'Black', 'Silver', 'Gray', 'Red', 'Blue', 'Green', 'Other',
]);

export const transmissionEnum = z.enum(['Automatic', 'Manual']);

export const listingTypeEnum = z.enum(['auction', 'fixed_price']);

export const auctionDurationEnum = z.enum(['24h', '48h', '3d', '7d']);

// ── Step 1: VIN Decode ──────────────────────────────────
export const vinSchema = z.object({
  vin: z
    .string()
    .min(5, 'VIN must be at least 5 characters')
    .max(17, 'VIN must be at most 17 characters')
    .transform((v) => v.toUpperCase()),
});

export type VinInput = z.infer<typeof vinSchema>;

// ── Step 2: Vehicle Details ─────────────────────────────
export const vehicleDetailsSchema = z.object({
  mileage: z
    .string()
    .min(1, 'Mileage is required')
    .regex(/^\d+$/, 'Mileage must be a number'),
  color: vehicleColorEnum,
  transmission: transmissionEnum,
  description: z.string().max(500, 'Description must be 500 characters or less').optional(),
});

export type VehicleDetailsInput = z.infer<typeof vehicleDetailsSchema>;

// ── Step 4: Pricing ─────────────────────────────────────
export const auctionPricingSchema = z.object({
  listingType: z.literal('auction'),
  startingPrice: z
    .string()
    .min(1, 'Starting price is required')
    .regex(/^\d+$/, 'Price must be a number'),
  duration: auctionDurationEnum,
});

export const fixedPricingSchema = z.object({
  listingType: z.literal('fixed_price'),
  fixedPrice: z
    .string()
    .min(1, 'Price is required')
    .regex(/^\d+$/, 'Price must be a number'),
});

export const pricingSchema = z.discriminatedUnion('listingType', [
  auctionPricingSchema,
  fixedPricingSchema,
]);

export type PricingInput = z.infer<typeof pricingSchema>;

// ── Full Create Listing (combined) ──────────────────────
export const createListingSchema = z.object({
  vin: vinSchema.shape.vin,
  mileage: vehicleDetailsSchema.shape.mileage,
  color: vehicleColorEnum,
  transmission: transmissionEnum,
  description: z.string().max(500).optional(),
  listingType: listingTypeEnum,
  startingPrice: z.string().regex(/^\d+$/).optional(),
  fixedPrice: z.string().regex(/^\d+$/).optional(),
  duration: auctionDurationEnum.optional(),
});

export type CreateListingInput = z.infer<typeof createListingSchema>;
