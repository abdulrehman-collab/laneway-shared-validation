import { placeBidSchema, bidActionSchema } from '../src/index';

describe('placeBidSchema', () => {
  it('accepts valid bid', () => {
    const result = placeBidSchema.safeParse({
      listingId: '550e8400-e29b-41d4-a716-446655440000',
      amount: 15000,
    });
    expect(result.success).toBe(true);
  });

  it('rejects zero amount', () => {
    const result = placeBidSchema.safeParse({
      listingId: '550e8400-e29b-41d4-a716-446655440000',
      amount: 0,
    });
    expect(result.success).toBe(false);
  });

  it('rejects negative amount', () => {
    const result = placeBidSchema.safeParse({
      listingId: '550e8400-e29b-41d4-a716-446655440000',
      amount: -100,
    });
    expect(result.success).toBe(false);
  });

  it('rejects invalid UUID', () => {
    const result = placeBidSchema.safeParse({
      listingId: 'not-a-uuid',
      amount: 15000,
    });
    expect(result.success).toBe(false);
  });
});

describe('bidActionSchema', () => {
  it('accepts accept action', () => {
    const result = bidActionSchema.safeParse({
      bidId: '550e8400-e29b-41d4-a716-446655440000',
      action: 'accept',
    });
    expect(result.success).toBe(true);
  });

  it('accepts reject action', () => {
    const result = bidActionSchema.safeParse({
      bidId: '550e8400-e29b-41d4-a716-446655440000',
      action: 'reject',
    });
    expect(result.success).toBe(true);
  });

  it('rejects invalid action', () => {
    const result = bidActionSchema.safeParse({
      bidId: '550e8400-e29b-41d4-a716-446655440000',
      action: 'cancel',
    });
    expect(result.success).toBe(false);
  });
});
