import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — UserName
 *
 * Rules:
 *  - 2–50 characters
 *  - no leading/trailing whitespace
 */
export class UserName {
  private static readonly MIN_LENGTH = 2;
  private static readonly MAX_LENGTH = 50;

  private readonly _value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationException('UserName', 'Name must not be empty.');
    }
    const trimmed = value.trim();
    if (trimmed.length < UserName.MIN_LENGTH) {
      throw new ValidationException(
        'UserName',
        `Name must be at least ${UserName.MIN_LENGTH} characters long.`,
      );
    }
    if (trimmed.length > UserName.MAX_LENGTH) {
      throw new ValidationException(
        'UserName',
        `Name must not exceed ${UserName.MAX_LENGTH} characters.`,
      );
    }
    this._value = trimmed;
  }

  get value(): string {
    return this._value;
  }

  equals(other: UserName): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
