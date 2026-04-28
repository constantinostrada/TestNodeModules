import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Price
 *
 * Rules:
 *  - must be a finite, positive number strictly greater than 0
 *  - no NaN, no Infinity
 *  - at most 2 decimal places (monetary precision)
 *
 * Equality is by value.
 */
export class Price {
  private static readonly MAX_VALUE = 1_000_000_000; // defensive upper bound
  private static readonly DECIMAL_PLACES = 2;

  private readonly _value: number;

  constructor(value: unknown) {
    if (typeof value !== 'number') {
      throw new ValidationException('price', 'Price must be a number.');
    }
    if (!Number.isFinite(value)) {
      throw new ValidationException('price', 'Price must be a finite number.');
    }
    if (value <= 0) {
      throw new ValidationException('price', 'Price must be greater than 0.');
    }
    if (value > Price.MAX_VALUE) {
      throw new ValidationException(
        'price',
        `Price must not exceed ${Price.MAX_VALUE}.`,
      );
    }
    // Reject values with more than 2 decimal places to avoid money rounding
    // surprises downstream. We compare against the rounded representation.
    const rounded = Math.round(value * 10 ** Price.DECIMAL_PLACES) / 10 ** Price.DECIMAL_PLACES;
    if (rounded !== value) {
      throw new ValidationException(
        'price',
        `Price must have at most ${Price.DECIMAL_PLACES} decimal places.`,
      );
    }
    this._value = value;
  }

  get value(): number {
    return this._value;
  }

  equals(other: Price): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value.toFixed(Price.DECIMAL_PLACES);
  }
}
