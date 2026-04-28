import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Category
 *
 * The catalogue of supported product categories is a fixed enumeration,
 * defined here in the domain as the single source of truth.
 *
 * Reasoning for a closed set (vs. free-text):
 *  - guarantees the UI dropdown and filters stay consistent
 *  - prevents typos like "eletronics" vs. "electronics" from leaking in
 *  - any change to the catalogue is a deliberate domain event
 */
export const PRODUCT_CATEGORIES = [
  'Electronics',
  'Clothing',
  'Home',
  'Kitchen',
  'Sports',
  'Books',
  'Toys',
  'Beauty',
  'Food',
  'Other',
] as const;

export type CategoryValue = (typeof PRODUCT_CATEGORIES)[number];

export class Category {
  private readonly _value: CategoryValue;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationException('Category', 'Category must not be empty.');
    }
    if (!Category.isValid(value)) {
      throw new ValidationException(
        'Category',
        `"${value}" is not a recognised category. Allowed: ${PRODUCT_CATEGORIES.join(', ')}.`,
      );
    }
    this._value = value as CategoryValue;
  }

  static isValid(value: string): value is CategoryValue {
    return (PRODUCT_CATEGORIES as readonly string[]).includes(value);
  }

  static all(): readonly CategoryValue[] {
    return PRODUCT_CATEGORIES;
  }

  get value(): CategoryValue {
    return this._value;
  }

  equals(other: Category): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
