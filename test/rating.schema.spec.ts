import { rateSellerSchema } from '../src/index';

describe('rateSellerSchema', () => {
  const valid = {
    sellerId: '550e8400-e29b-41d4-a716-446655440000',
    ratings: {
      communication: 5,
      vehicleAccuracy: 4,
      shippingDelivery: 3,
      documentationSpeed: 5,
      overallExperience: 4,
    },
  };

  it('accepts valid rating', () => {
    const result = rateSellerSchema.safeParse(valid);
    expect(result.success).toBe(true);
  });

  it('accepts with review text', () => {
    const result = rateSellerSchema.safeParse({ ...valid, reviewText: 'Great seller!' });
    expect(result.success).toBe(true);
  });

  it('rejects rating below 1', () => {
    const result = rateSellerSchema.safeParse({
      ...valid,
      ratings: { ...valid.ratings, communication: 0 },
    });
    expect(result.success).toBe(false);
  });

  it('rejects rating above 5', () => {
    const result = rateSellerSchema.safeParse({
      ...valid,
      ratings: { ...valid.ratings, overallExperience: 6 },
    });
    expect(result.success).toBe(false);
  });

  it('rejects review text over 500 chars', () => {
    const result = rateSellerSchema.safeParse({ ...valid, reviewText: 'x'.repeat(501) });
    expect(result.success).toBe(false);
  });

  it('rejects missing rating category', () => {
    const { communication, ...incomplete } = valid.ratings;
    const result = rateSellerSchema.safeParse({
      ...valid,
      ratings: incomplete,
    });
    expect(result.success).toBe(false);
  });
});
