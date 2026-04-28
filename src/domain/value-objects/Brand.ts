import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Brand
 *
 * Rules:
 *  - 1–60 characters (trimmed)
 */
export class Brand {
  private static readonly MIN_LENGTH = 1;
  private static readonly MAX_LENGTH = 60;

  private readonly _value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationException('Brand', 'Brand must not be empty.');
    }
    const trimmed = value.trim();
    if (trimmed.length < Brand.MIN_LENGTH) {
      throw new ValidationException(
        'Brand',
        `Brand must be at least ${Brand.MIN_LENGTH} character long.`,
      );
    }
    if (trimmed.length > Brand.MAX_LENGTH) {
      throw new ValidationException(
        'Brand',
        `Brand must not exceed ${Brand.MAX_LENGTH} characters.`,
      );
    }
    this._value = trimmed;
  }

  get value(): string {
    return this._value;
  }

  equals(other: Brand): boolean {
    return this._value.toLowerCase() === other._value.toLowerCase();
  }

  toString(): string {
    return this._value;
  }
}
