import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — ProductName
 *
 * Rules:
 *  - 2–120 characters after trimming
 *  - not empty / whitespace-only
 */
export class ProductName {
  private static readonly MIN_LENGTH = 2;
  private static readonly MAX_LENGTH = 120;

  private readonly _value: string;

  constructor(value: unknown) {
    if (typeof value !== 'string') {
      throw new ValidationException('name', 'Product name must be a string.');
    }
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      throw new ValidationException('name', 'Product name must not be empty.');
    }
    if (trimmed.length < ProductName.MIN_LENGTH) {
      throw new ValidationException(
        'name',
        `Product name must be at least ${ProductName.MIN_LENGTH} characters long.`,
      );
    }
    if (trimmed.length > ProductName.MAX_LENGTH) {
      throw new ValidationException(
        'name',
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
