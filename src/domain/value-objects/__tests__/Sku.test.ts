import { Sku } from '../Sku';
import { ValidationException } from '../../exceptions/ValidationException';

describe('Sku', () => {
  it('accepts uppercase letters, digits and hyphens', () => {
    expect(new Sku('ABC-123').value).toBe('ABC-123');
    expect(new Sku('A').value).toBe('A');
    expect(new Sku('0').value).toBe('0');
    expect(new Sku('WIDGET-2024-X').value).toBe('WIDGET-2024-X');
  });

  it('rejects non-string input defensively', () => {
    expect(() => new Sku(undefined)).toThrow(ValidationException);
    expect(() => new Sku(null)).toThrow(ValidationException);
    expect(() => new Sku(123)).toThrow(ValidationException);
    expect(() => new Sku({})).toThrow(ValidationException);
  });

  it('rejects empty strings', () => {
    expect(() => new Sku('')).toThrow(ValidationException);
  });

  it('rejects lowercase letters', () => {
    expect(() => new Sku('abc-123')).toThrow(ValidationException);
    expect(() => new Sku('ABC-12a')).toThrow(ValidationException);
  });

  it('rejects spaces', () => {
    expect(() => new Sku('ABC 123')).toThrow(ValidationException);
    expect(() => new Sku(' ABC')).toThrow(ValidationException);
    expect(() => new Sku('ABC ')).toThrow(ValidationException);
  });

  it('rejects disallowed punctuation', () => {
    expect(() => new Sku('ABC_123')).toThrow(ValidationException);
    expect(() => new Sku('ABC.123')).toThrow(ValidationException);
    expect(() => new Sku('ABC/123')).toThrow(ValidationException);
  });

  it('considers two instances with the same value as equal', () => {
    expect(new Sku('ABC-1').equals(new Sku('ABC-1'))).toBe(true);
  });
});
