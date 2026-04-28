import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Sku
 *
 * Stock Keeping Unit — the natural key used by the catalogue.
 *
 * Rules:
 *  - must be a non-empty string
 *  - format: one or more characters, each one of [A-Z], [0-9] or "-"
 *    (no spaces, no lowercase letters, no other punctuation)
 *  - max 64 characters (defensive upper bound)
 *
 * Equality is by value.
 */
export class Sku {
  private static readonly MAX_LENGTH = 64;
  private static readonly SKU_REGEX = /^[A-Z0-9-]+$/;

  private readonly _value: string;

  constructor(value: unknown) {
    if (typeof value !== 'string') {
      throw new ValidationException('sku', 'SKU must be a string.');
    }
    if (value.length === 0) {
      throw new ValidationException('sku', 'SKU must not be empty.');
    }
    if (value.length > Sku.MAX_LENGTH) {
      throw new ValidationException(
        'sku',
        `SKU must not exceed ${Sku.MAX_LENGTH} characters.`,
      );
    }
    if (!Sku.SKU_REGEX.test(value)) {
      throw new ValidationException(
        'sku',
        'SKU must contain only uppercase letters (A-Z), digits (0-9), and hyphens ("-"); no spaces or lowercase letters are allowed.',
      );
    }
    this._value = value;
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
