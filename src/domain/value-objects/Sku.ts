import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Sku
 *
 * Stock Keeping Unit identifier.
 *
 * Rules:
 *  - non-empty
 *  - 3–32 characters
 *  - uppercase alphanumerics, dashes and underscores only
 *  - stored in upper-case (normalised) so comparisons are case-insensitive
 */
export class Sku {
  private static readonly MIN_LENGTH = 3;
  private static readonly MAX_LENGTH = 32;
  private static readonly SKU_REGEX = /^[A-Z0-9_-]+$/;

  private readonly _value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationException('Sku', 'SKU must not be empty.');
    }
    const normalised = value.trim().toUpperCase();
    if (normalised.length < Sku.MIN_LENGTH) {
      throw new ValidationException(
        'Sku',
        `SKU must be at least ${Sku.MIN_LENGTH} characters long.`,
      );
    }
    if (normalised.length > Sku.MAX_LENGTH) {
      throw new ValidationException(
        'Sku',
        `SKU must not exceed ${Sku.MAX_LENGTH} characters.`,
      );
    }
    if (!Sku.SKU_REGEX.test(normalised)) {
      throw new ValidationException(
        'Sku',
        `"${value}" contains invalid characters. Allowed: A-Z, 0-9, "-", "_".`,
      );
    }
    this._value = normalised;
  }

  get value(): string {
    return this._value;
  }

  equals(other: Sku): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
