import {
  vinSchema,
  vehicleDetailsSchema,
  pricingSchema,
  createListingSchema,
} from '../src/index';

describe('vinSchema', () => {
  it('accepts valid 17-char VIN', () => {
    const result = vinSchema.safeParse({ vin: '1HGCM82633A004352' });
    expect(result.success).toBe(true);
  });

  it('uppercases VIN', () => {
    const result = vinSchema.safeParse({ vin: '1hgcm82633a004352' });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.vin).toBe('1HGCM82633A004352');
  });

  it('accepts 5-char partial VIN', () => {
    const result = vinSchema.safeParse({ vin: '1HGCM' });
    expect(result.success).toBe(true);
  });

  it('rejects too short VIN', () => {
    const result = vinSchema.safeParse({ vin: 'AB' });
    expect(result.success).toBe(false);
  });

  it('rejects too long VIN', () => {
    const result = vinSchema.safeParse({ vin: '1HGCM82633A00435XX' });
    expect(result.success).toBe(false);
  });
});

describe('vehicleDetailsSchema', () => {
  it('accepts valid details', () => {
    const result = vehicleDetailsSchema.safeParse({
      mileage: '45000',
      color: 'Black',
      transmission: 'Automatic',
    });
    expect(result.success).toBe(true);
  });

  it('accepts with description', () => {
    const result = vehicleDetailsSchema.safeParse({
      mileage: '45000',
      color: 'Red',
      transmission: 'Manual',
      description: 'Clean title, one owner',
    });
    expect(result.success).toBe(true);
  });

  it('rejects invalid color', () => {
    const result = vehicleDetailsSchema.safeParse({
      mileage: '45000',
      color: 'Purple',
      transmission: 'Automatic',
    });
    expect(result.success).toBe(false);
  });

  it('rejects non-numeric mileage', () => {
    const result = vehicleDetailsSchema.safeParse({
      mileage: 'abc',
      color: 'Black',
      transmission: 'Automatic',
    });
    expect(result.success).toBe(false);
  });

  it('rejects description over 500 chars', () => {
    const result = vehicleDetailsSchema.safeParse({
      mileage: '45000',
      color: 'Black',
      transmission: 'Automatic',
      description: 'x'.repeat(501),
    });
    expect(result.success).toBe(false);
  });
});

describe('pricingSchema', () => {
  it('accepts auction pricing', () => {
    const result = pricingSchema.safeParse({
      listingType: 'auction',
      startingPrice: '5000',
      duration: '7d',
    });
    expect(result.success).toBe(true);
  });

  it('accepts fixed price pricing', () => {
    const result = pricingSchema.safeParse({
      listingType: 'fixed_price',
      fixedPrice: '25000',
    });
    expect(result.success).toBe(true);
  });

  it('rejects auction without starting price', () => {
    const result = pricingSchema.safeParse({
      listingType: 'auction',
      startingPrice: '',
      duration: '3d',
    });
    expect(result.success).toBe(false);
  });

  it('rejects invalid duration', () => {
    const result = pricingSchema.safeParse({
      listingType: 'auction',
      startingPrice: '5000',
      duration: '10d',
    });
    expect(result.success).toBe(false);
  });
});

describe('createListingSchema', () => {
  it('accepts full valid listing', () => {
    const result = createListingSchema.safeParse({
      vin: '1HGCM82633A004352',
      mileage: '45000',
      color: 'Black',
      transmission: 'Automatic',
      listingType: 'auction',
      startingPrice: '5000',
      duration: '7d',
    });
    expect(result.success).toBe(true);
  });
});
