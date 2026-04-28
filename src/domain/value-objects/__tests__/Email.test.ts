import { Email } from '../Email';
import { ValidationException } from '../../exceptions/ValidationException';

describe('Email', () => {
  it('creates a valid Email and normalises to lowercase', () => {
    const email = new Email('User@Example.COM');
    expect(email.value).toBe('user@example.com');
  });

  it('trims surrounding whitespace', () => {
    const email = new Email('  alice@example.com  ');
    expect(email.value).toBe('alice@example.com');
  });

  it('throws ValidationException for an empty string', () => {
    expect(() => new Email('')).toThrow(ValidationException);
  });

  it('throws ValidationException for a string without @', () => {
    expect(() => new Email('notanemail.com')).toThrow(ValidationException);
  });

  it('throws ValidationException for a string without domain', () => {
    expect(() => new Email('user@')).toThrow(ValidationException);
  });

  it('considers two instances with the same normalised value as equal', () => {
    const a = new Email('alice@example.com');
    const b = new Email('ALICE@EXAMPLE.COM');
    expect(a.equals(b)).toBe(true);
  });

  it('considers two different emails as not equal', () => {
    const a = new Email('alice@example.com');
    const b = new Email('bob@example.com');
    expect(a.equals(b)).toBe(false);
  });
});
