import { UniqueId } from '../UniqueId';
import { ValidationException } from '../../exceptions/ValidationException';

describe('UniqueId', () => {
  const validUuid = '550e8400-e29b-41d4-a716-446655440000';

  it('creates a valid UniqueId from a UUID string', () => {
    const id = new UniqueId(validUuid);
    expect(id.value).toBe(validUuid);
  });

  it('throws ValidationException for an empty string', () => {
    expect(() => new UniqueId('')).toThrow(ValidationException);
  });

  it('throws ValidationException for whitespace-only string', () => {
    expect(() => new UniqueId('   ')).toThrow(ValidationException);
  });

  it('throws ValidationException for a non-UUID string', () => {
    expect(() => new UniqueId('not-a-uuid')).toThrow(ValidationException);
  });

  it('considers two instances with the same value as equal', () => {
    const a = new UniqueId(validUuid);
    const b = new UniqueId(validUuid);
    expect(a.equals(b)).toBe(true);
  });

  it('considers two instances with different values as not equal', () => {
    const a = new UniqueId(validUuid);
    const b = new UniqueId('660e8400-e29b-41d4-a716-446655440000');
    expect(a.equals(b)).toBe(false);
  });

  it('returns the UUID string from toString()', () => {
    const id = new UniqueId(validUuid);
    expect(id.toString()).toBe(validUuid);
  });
});
