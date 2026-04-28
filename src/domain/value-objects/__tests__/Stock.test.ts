import { Stock } from '../Stock';
import { ValidationException } from '../../exceptions/ValidationException';

describe('Stock', () => {
  it('accepts zero and positive integers', () => {
    expect(new Stock(0).value).toBe(0);
    expect(new Stock(1).value).toBe(1);
    expect(new Stock(9999).value).toBe(9999);
  });

  it('rejects negative values', () => {
    expect(() => new Stock(-1)).toThrow(ValidationException);
  });

  it('rejects non-integer numbers', () => {
    expect(() => new Stock(1.5)).toThrow(ValidationException);
  });

  it('rejects non-number input defensively', () => {
    expect(() => new Stock(undefined)).toThrow(ValidationException);
    expect(() => new Stock(null)).toThrow(ValidationException);
    expect(() => new Stock('5')).toThrow(ValidationException);
  });

  it('rejects NaN and Infinity', () => {
    expect(() => new Stock(Number.NaN)).toThrow(ValidationException);
    expect(() => new Stock(Number.POSITIVE_INFINITY)).toThrow(ValidationException);
  });
});
