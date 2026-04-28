import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Sku
 *
 * A Stock Keeping Unit identifier. Rules:
 *  - non-empty after trim
 *  - 3–32 characters
 *  - uppercase letters, digits, and dashes only (e.g. "ABC-123")
 *
 * Stored in normalised UPPERCASE form so that equality is case-insensitive.
 */
export class Sku {
  private static readonly MIN_LENGTH = 3;
  private static readonly MAX_LENGTH = 32;
  private static readonly SKU_REGEX = /^[A-Z0-9-]+$/;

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
        `"${value}" contains invalid characters. Only A-Z, 0-9 and "-" are allowed.`,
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
