import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Price
 *
 * Stored as an integer number of cents to avoid floating-point errors.
 * Public API still accepts/exposes a decimal `amount` for convenience.
 *
 * Rules:
 *  - finite, non-negative
 *  - no more than 2 fractional digits
 */
export class Price {
  private readonly _cents: number;
  private readonly _currency: string;

  constructor(amount: number, currency = 'USD') {
    if (typeof amount !== 'number' || !Number.isFinite(amount)) {
      throw new ValidationException('Price', 'Price must be a finite number.');
    }
    if (amount < 0) {
      throw new ValidationException('Price', 'Price must not be negative.');
    }
    const cents = Math.round(amount * 100);
    // Guard against silent rounding of >2-decimal inputs
    if (Math.abs(amount * 100 - cents) > 1e-6) {
      throw new ValidationException('Price', 'Price must have at most 2 decimal places.');
    }
    if (!currency || currency.trim().length !== 3) {
      throw new ValidationException('Price', 'Currency must be a 3-letter ISO code.');
    }
    this._cents = cents;
    this._currency = currency.trim().toUpperCase();
  }

  /** Decimal amount (e.g. 19.99). */
  get amount(): number {
    return this._cents / 100;
  }

  get cents(): number {
    return this._cents;
  }

  get currency(): string {
    return this._currency;
  }

  equals(other: Price): boolean {
    return this._cents === other._cents && this._currency === other._currency;
  }

  toString(): string {
    return `${this.amount.toFixed(2)} ${this._currency}`;
  }
}
