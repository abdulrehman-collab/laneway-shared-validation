import { createAppraisalSchema } from '../src/index';

describe('createAppraisalSchema', () => {
  const valid = {
    listingId: '550e8400-e29b-41d4-a716-446655440000',
    exteriorScore: 4,
    interiorScore: 5,
    mechanicalScore: 3,
    estimatedValue: '42500',
  };

  it('accepts valid appraisal', () => {
    const result = createAppraisalSchema.safeParse(valid);
    expect(result.success).toBe(true);
  });

  it('accepts with notes', () => {
    const result = createAppraisalSchema.safeParse({ ...valid, notes: 'Minor scratches on bumper' });
    expect(result.success).toBe(true);
  });

  it('rejects score below 1', () => {
    const result = createAppraisalSchema.safeParse({ ...valid, exteriorScore: 0 });
    expect(result.success).toBe(false);
  });

  it('rejects score above 5', () => {
    const result = createAppraisalSchema.safeParse({ ...valid, mechanicalScore: 6 });
    expect(result.success).toBe(false);
  });

  it('rejects non-integer score', () => {
    const result = createAppraisalSchema.safeParse({ ...valid, interiorScore: 3.5 });
    expect(result.success).toBe(false);
  });

  it('rejects non-numeric estimated value', () => {
    const result = createAppraisalSchema.safeParse({ ...valid, estimatedValue: 'abc' });
    expect(result.success).toBe(false);
  });

  it('rejects notes over 500 chars', () => {
    const result = createAppraisalSchema.safeParse({ ...valid, notes: 'x'.repeat(501) });
    expect(result.success).toBe(false);
  });
});
