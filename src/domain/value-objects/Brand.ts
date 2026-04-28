import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Brand
 *
 * Rules:
 *  - 1–60 characters after trim
 */
export class Brand {
  private static readonly MAX_LENGTH = 60;

  private readonly _value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationException('Brand', 'Brand must not be empty.');
    }
    const trimmed = value.trim();
    if (trimmed.length > Brand.MAX_LENGTH) {
      throw new ValidationException(
        'Brand',
        `Brand must not exceed ${Brand.MAX_LENGTH} characters.`,
      );
    }
    this._value = trimmed;
  }

  get value(): string {
    return this._value;
  }

  equals(other: Brand): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
