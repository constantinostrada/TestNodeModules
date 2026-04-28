import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Stock
 *
 * Quantity of a product available in inventory.
 *
 * Rules:
 *  - non-negative integer
 *  - also exposes a domain-level "critical" threshold (< 5) so callers
 *    never hard-code the rule.
 */
export class Stock {
  /** Units strictly below this value are considered "critical stock". */
  public static readonly CRITICAL_THRESHOLD = 5;

  private readonly _value: number;

  constructor(value: number) {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new ValidationException('Stock', 'Stock must be a finite number.');
    }
    if (!Number.isInteger(value)) {
      throw new ValidationException('Stock', 'Stock must be an integer.');
    }
    if (value < 0) {
      throw new ValidationException('Stock', 'Stock must not be negative.');
    }
    this._value = value;
  }

  get value(): number {
    return this._value;
  }

  /** True when the available quantity is below the critical threshold. */
  isCritical(): boolean {
    return this._value < Stock.CRITICAL_THRESHOLD;
  }

  equals(other: Stock): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return String(this._value);
  }
}
