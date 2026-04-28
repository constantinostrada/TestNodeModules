import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Email
 *
 * Stores a validated, normalised (lower-cased) e-mail address.
 * Equality is by value.
 */
export class Email {
  private static readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  private readonly _value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationException('Email', 'Email must not be empty.');
    }
    const normalised = value.trim().toLowerCase();
    if (!Email.EMAIL_REGEX.test(normalised)) {
      throw new ValidationException('Email', `"${value}" is not a valid email address.`);
    }
    this._value = normalised;
  }

  get value(): string {
    return this._value;
  }

  equals(other: Email): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
