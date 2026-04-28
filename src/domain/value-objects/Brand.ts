import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Brand
 *
 * Rules:
 *  - 1–80 characters after trimming
 *  - not empty / whitespace-only
 */
export class Brand {
  private static readonly MIN_LENGTH = 1;
  private static readonly MAX_LENGTH = 80;

  private readonly _value: string;

  constructor(value: unknown) {
    if (typeof value !== 'string') {
      throw new ValidationException('brand', 'Brand must be a string.');
    }
    const trimmed = value.trim();
    if (trimmed.length < Brand.MIN_LENGTH) {
      throw new ValidationException('brand', 'Brand must not be empty.');
    }
    if (trimmed.length > Brand.MAX_LENGTH) {
      throw new ValidationException(
        'brand',
        `Brand must not exceed ${Brand.MAX_LENGTH} characters.`,
      );
    }
    this._value = trimmed;
  }

  get value(): string {
    return this._value;
  }

  equals(other: Brand): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
