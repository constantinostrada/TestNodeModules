import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — ProductName
 *
 * Rules:
 *  - 2–120 characters after trim
 *  - no leading/trailing whitespace
 */
export class ProductName {
  private static readonly MIN_LENGTH = 2;
  private static readonly MAX_LENGTH = 120;

  private readonly _value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationException('ProductName', 'Product name must not be empty.');
    }
    const trimmed = value.trim();
    if (trimmed.length < ProductName.MIN_LENGTH) {
      throw new ValidationException(
        'ProductName',
        `Product name must be at least ${ProductName.MIN_LENGTH} characters long.`,
      );
    }
    if (trimmed.length > ProductName.MAX_LENGTH) {
      throw new ValidationException(
        'ProductName',
        `Product name must not exceed ${ProductName.MAX_LENGTH} characters.`,
      );
    }
    this._value = trimmed;
  }

  get value(): string {
    return this._value;
  }

  equals(other: ProductName): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
