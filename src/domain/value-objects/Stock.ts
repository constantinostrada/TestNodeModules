import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Stock
 *
 * Represents an integer quantity on hand.
 *
 * Rules:
 *  - must be a finite integer
 *  - must be ≥ 0 (zero is allowed: "out of stock")
 *  - no NaN, no Infinity, no fractional units
 */
export class Stock {
  private static readonly MAX_VALUE = 1_000_000_000; // defensive upper bound

  private readonly _value: number;

  constructor(value: unknown) {
    if (typeof value !== 'number') {
      throw new ValidationException('stock', 'Stock must be a number.');
    }
    if (!Number.isFinite(value)) {
      throw new ValidationException('stock', 'Stock must be a finite number.');
    }
    if (!Number.isInteger(value)) {
      throw new ValidationException('stock', 'Stock must be an integer.');
    }
    if (value < 0) {
      throw new ValidationException('stock', 'Stock must be greater than or equal to 0.');
    }
    if (value > Stock.MAX_VALUE) {
      throw new ValidationException(
        'stock',
        `Stock must not exceed ${Stock.MAX_VALUE}.`,
      );
    }
    this._value = value;
  }

  get value(): number {
    return this._value;
  }

  equals(other: Stock): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return String(this._value);
  }
}
