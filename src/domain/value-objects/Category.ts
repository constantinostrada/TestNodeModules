import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Category
 *
 * A product category label.
 *
 * Rules:
 *  - 2–60 characters (trimmed)
 *  - equality is case-insensitive (so "Home" === "home")
 */
export class Category {
  private static readonly MIN_LENGTH = 2;
  private static readonly MAX_LENGTH = 60;

  private readonly _value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationException('Category', 'Category must not be empty.');
    }
    const trimmed = value.trim();
    if (trimmed.length < Category.MIN_LENGTH) {
      throw new ValidationException(
        'Category',
        `Category must be at least ${Category.MIN_LENGTH} characters long.`,
      );
    }
    if (trimmed.length > Category.MAX_LENGTH) {
      throw new ValidationException(
        'Category',
        `Category must not exceed ${Category.MAX_LENGTH} characters.`,
      );
    }
    this._value = trimmed;
  }

  get value(): string {
    return this._value;
  }

  equals(other: Category): boolean {
    return this._value.toLowerCase() === other._value.toLowerCase();
  }

  toString(): string {
    return this._value;
  }
}
