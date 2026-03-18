import {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
} from '../src/index';

describe('loginSchema', () => {
  it('accepts valid credentials', () => {
    const result = loginSchema.safeParse({ email: 'dealer@example.com', password: 'pass123' });
    expect(result.success).toBe(true);
  });

  it('rejects invalid email', () => {
    const result = loginSchema.safeParse({ email: 'not-an-email', password: 'pass123' });
    expect(result.success).toBe(false);
  });

  it('rejects empty password', () => {
    const result = loginSchema.safeParse({ email: 'dealer@example.com', password: '' });
    expect(result.success).toBe(false);
  });
});

describe('registerSchema', () => {
  const validData = {
    role: 'buyer' as const,
    dealerNumber: 'DL-12345678',
    dealerName: 'Parkline Motors',
    address: '123 Auto Row',
    city: 'Dallas',
    state: 'TX',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john@parkline.com',
    phone: '(555) 000-0000',
    password: 'Strong1!pass',
    confirmPassword: 'Strong1!pass',
  };

  it('accepts valid registration', () => {
    const result = registerSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('accepts hivelot role', () => {
    const result = registerSchema.safeParse({ ...validData, role: 'hivelot' });
    expect(result.success).toBe(true);
  });

  it('rejects invalid role', () => {
    const result = registerSchema.safeParse({ ...validData, role: 'admin' });
    expect(result.success).toBe(false);
  });

  it('rejects weak password (no uppercase)', () => {
    const result = registerSchema.safeParse({ ...validData, password: 'weak1!pass', confirmPassword: 'weak1!pass' });
    expect(result.success).toBe(false);
  });

  it('rejects weak password (no number)', () => {
    const result = registerSchema.safeParse({ ...validData, password: 'Weak!pass', confirmPassword: 'Weak!pass' });
    expect(result.success).toBe(false);
  });

  it('rejects weak password (no special char)', () => {
    const result = registerSchema.safeParse({ ...validData, password: 'Weak1pass', confirmPassword: 'Weak1pass' });
    expect(result.success).toBe(false);
  });

  it('rejects mismatched passwords', () => {
    const result = registerSchema.safeParse({ ...validData, confirmPassword: 'Different1!' });
    expect(result.success).toBe(false);
  });

  it('rejects missing dealer number', () => {
    const result = registerSchema.safeParse({ ...validData, dealerNumber: '' });
    expect(result.success).toBe(false);
  });
});

describe('forgotPasswordSchema', () => {
  it('accepts valid email', () => {
    const result = forgotPasswordSchema.safeParse({ email: 'dealer@example.com' });
    expect(result.success).toBe(true);
  });

  it('rejects invalid email', () => {
    const result = forgotPasswordSchema.safeParse({ email: 'bad' });
    expect(result.success).toBe(false);
  });
});

describe('resetPasswordSchema', () => {
  it('accepts valid reset', () => {
    const result = resetPasswordSchema.safeParse({ password: 'NewPass1!', confirm: 'NewPass1!' });
    expect(result.success).toBe(true);
  });

  it('rejects mismatched passwords', () => {
    const result = resetPasswordSchema.safeParse({ password: 'NewPass1!', confirm: 'Different1!' });
    expect(result.success).toBe(false);
  });
});

describe('changePasswordSchema', () => {
  it('accepts valid change', () => {
    const result = changePasswordSchema.safeParse({
      currentPassword: 'old123',
      newPassword: 'NewPass1!',
      confirmPassword: 'NewPass1!',
    });
    expect(result.success).toBe(true);
  });

  it('rejects mismatched new passwords', () => {
    const result = changePasswordSchema.safeParse({
      currentPassword: 'old123',
      newPassword: 'NewPass1!',
      confirmPassword: 'Wrong1!',
    });
    expect(result.success).toBe(false);
  });
});
