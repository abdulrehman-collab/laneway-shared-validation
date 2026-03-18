import { z } from 'zod';

// ── Update Account ──────────────────────────────────────
export const updateAccountSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
});

export type UpdateAccountInput = z.infer<typeof updateAccountSchema>;

// ── Update Dealership ───────────────────────────────────
export const updateDealershipSchema = z.object({
  dealershipName: z.string().min(1, 'Dealership name is required'),
  street: z.string().min(1, 'Street address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  zip: z
    .string()
    .min(1, 'Zip code is required')
    .regex(/^\d{5}(-\d{4})?$/, 'Invalid zip code format'),
  phone: z.string().min(1, 'Phone number is required'),
});

export type UpdateDealershipInput = z.infer<typeof updateDealershipSchema>;
