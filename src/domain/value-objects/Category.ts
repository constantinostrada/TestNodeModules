import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Category
 *
 * Rules:
 *  - 1–80 characters after trimming
 *  - not empty / whitespace-only
 */
export class Category {
  private static readonly MIN_LENGTH = 1;
  private static readonly MAX_LENGTH = 80;

  private readonly _value: string;

  constructor(value: unknown) {
    if (typeof value !== 'string') {
      throw new ValidationException('category', 'Category must be a string.');
    }
    const trimmed = value.trim();
    if (trimmed.length < Category.MIN_LENGTH) {
      throw new ValidationException('category', 'Category must not be empty.');
    }
    if (trimmed.length > Category.MAX_LENGTH) {
      throw new ValidationException(
        'category',
        `Category must not exceed ${Category.MAX_LENGTH} characters.`,
      );
    }
    this._value = trimmed;
  }

  get value(): string {
    return this._value;
  }

  equals(other: Category): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
