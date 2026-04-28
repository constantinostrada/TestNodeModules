import { Price } from '../Price';
import { ValidationException } from '../../exceptions/ValidationException';

describe('Price', () => {
  it('accepts positive numbers with up to two decimal places', () => {
    expect(new Price(1).value).toBe(1);
    expect(new Price(9.99).value).toBe(9.99);
    expect(new Price(100.5).value).toBe(100.5);
  });

  it('rejects zero and negative numbers', () => {
    expect(() => new Price(0)).toThrow(ValidationException);
    expect(() => new Price(-0.01)).toThrow(ValidationException);
    expect(() => new Price(-100)).toThrow(ValidationException);
  });

  it('rejects non-number input defensively', () => {
    expect(() => new Price(undefined)).toThrow(ValidationException);
    expect(() => new Price(null)).toThrow(ValidationException);
    expect(() => new Price('10')).toThrow(ValidationException);
    expect(() => new Price({})).toThrow(ValidationException);
  });

  it('rejects NaN and Infinity', () => {
    expect(() => new Price(Number.NaN)).toThrow(ValidationException);
    expect(() => new Price(Number.POSITIVE_INFINITY)).toThrow(ValidationException);
    expect(() => new Price(Number.NEGATIVE_INFINITY)).toThrow(ValidationException);
  });

  it('rejects values with more than 2 decimal places', () => {
    expect(() => new Price(1.234)).toThrow(ValidationException);
  });
});
