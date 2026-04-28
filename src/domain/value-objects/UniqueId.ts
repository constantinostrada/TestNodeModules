import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — UniqueId
 *
 * Wraps a string identifier (UUID, CUID, etc.) and enforces:
 *  - non-empty
 *  - basic UUID v4 format (can be relaxed if other ID formats are used)
 *
 * Equality is determined by value, not reference.
 */
export class UniqueId {
  private static readonly UUID_REGEX =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  private readonly _value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationException('UniqueId', 'ID must not be empty.');
    }
    if (!UniqueId.UUID_REGEX.test(value)) {
      throw new ValidationException('UniqueId', `"${value}" is not a valid UUID.`);
    }
    this._value = value;
  }

  get value(): string {
    return this._value;
  }

  equals(other: UniqueId): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
