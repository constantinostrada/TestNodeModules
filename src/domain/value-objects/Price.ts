import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Price
 *
 * Represents a monetary amount in minor units (cents) to avoid
 * floating-point arithmetic errors common to pricing domains.
 *
 * Public surface uses a decimal `amount` (e.g. 19.99) for ergonomics,
 * but storage is always an integer number of cents.
 *
 * Rules:
 *  - amount must be a finite number
 *  - amount must be >= 0
 *  - amount must have at most 2 decimal places
 */
export class Price {
  private static readonly SCALE = 100; // 2 decimal places → cents

  /** Stored as an integer number of cents. */
  private readonly _cents: number;

  constructor(amount: number) {
    if (typeof amount !== 'number' || !Number.isFinite(amount)) {
      throw new ValidationException('Price', 'Price must be a finite number.');
    }
    if (amount < 0) {
      throw new ValidationException('Price', 'Price must not be negative.');
    }

    // Round to avoid binary float artefacts like 19.99 * 100 = 1998.9999…
    const cents = Math.round(amount * Price.SCALE);

    // Guard: reject inputs whose precision exceeds 2 decimals
    if (Math.abs(cents / Price.SCALE - amount) > 1e-9) {
      throw new ValidationException(
        'Price',
        'Price must have at most 2 decimal places.',
      );
    }

    this._cents = cents;
  }

  /** Decimal amount (e.g. 19.99). */
  get amount(): number {
    return this._cents / Price.SCALE;
  }

  /** Raw amount in minor units (cents). Useful for persistence. */
  get cents(): number {
    return this._cents;
  }

  equals(other: Price): boolean {
    return this._cents === other._cents;
  }

  toString(): string {
    return this.amount.toFixed(2);
  }
}
