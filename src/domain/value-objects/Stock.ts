import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Stock
 *
 * Represents an on-hand product quantity.
 *
 * Rules:
 *  - non-negative integer
 *
 * Business thresholds:
 *  - OUT_OF_STOCK: quantity === 0
 *  - CRITICAL:     0 < quantity < CRITICAL_THRESHOLD
 *
 * The CRITICAL_THRESHOLD is a single source of truth consumed by
 * both the domain and the UI (via a DTO flag) — never hard-coded
 * at the presentation layer.
 */
export class Stock {
  /** Below this quantity (exclusive) a product is considered "critical". */
  public static readonly CRITICAL_THRESHOLD = 5;

  private readonly _quantity: number;

  constructor(quantity: number) {
    if (typeof quantity !== 'number' || !Number.isFinite(quantity)) {
      throw new ValidationException('Stock', 'Stock quantity must be a finite number.');
    }
    if (!Number.isInteger(quantity)) {
      throw new ValidationException('Stock', 'Stock quantity must be an integer.');
    }
    if (quantity < 0) {
      throw new ValidationException('Stock', 'Stock quantity must not be negative.');
    }
    this._quantity = quantity;
  }

  get quantity(): number {
    return this._quantity;
  }

  isOutOfStock(): boolean {
    return this._quantity === 0;
  }

  /** True when stock is low (but not zero) — i.e. needs reordering attention. */
  isCritical(): boolean {
    return this._quantity > 0 && this._quantity < Stock.CRITICAL_THRESHOLD;
  }

  /** True when stock is at or below the critical threshold (includes zero). */
  needsAttention(): boolean {
    return this._quantity < Stock.CRITICAL_THRESHOLD;
  }

  equals(other: Stock): boolean {
    return this._quantity === other._quantity;
  }

  toString(): string {
    return String(this._quantity);
  }
}
