import { User } from '../User';
import { ValidationException } from '../../exceptions/ValidationException';

const validId = '550e8400-e29b-41d4-a716-446655440000';

describe('User entity', () => {
  describe('User.create()', () => {
    it('creates a user with valid props', () => {
      const user = User.create({ id: validId, name: 'Alice Smith', email: 'alice@example.com' });
      expect(user.id.value).toBe(validId);
      expect(user.name.value).toBe('Alice Smith');
      expect(user.email.value).toBe('alice@example.com');
    });

    it('throws ValidationException for an invalid email', () => {
      expect(() =>
        User.create({ id: validId, name: 'Alice', email: 'not-an-email' }),
      ).toThrow(ValidationException);
    });

    it('throws ValidationException for a name that is too short', () => {
      expect(() =>
        User.create({ id: validId, name: 'A', email: 'alice@example.com' }),
      ).toThrow(ValidationException);
    });

    it('throws ValidationException for an invalid UUID', () => {
      expect(() =>
        User.create({ id: 'bad-id', name: 'Alice', email: 'alice@example.com' }),
      ).toThrow(ValidationException);
    });

    it('sets createdAt and updatedAt to the current time', () => {
      const before = Date.now();
      const user = User.create({ id: validId, name: 'Alice', email: 'alice@example.com' });
      const after = Date.now();
      expect(user.createdAt.getTime()).toBeGreaterThanOrEqual(before);
      expect(user.createdAt.getTime()).toBeLessThanOrEqual(after);
    });
  });

  describe('user.changeName()', () => {
    it('updates the name and bumps updatedAt', () => {
      const user = User.create({ id: validId, name: 'Alice', email: 'alice@example.com' });
      const before = user.updatedAt;
      user.changeName('Alice Wonderland');
      expect(user.name.value).toBe('Alice Wonderland');
      expect(user.updatedAt.getTime()).toBeGreaterThanOrEqual(before.getTime());
    });

    it('throws ValidationException for an invalid new name', () => {
      const user = User.create({ id: validId, name: 'Alice', email: 'alice@example.com' });
      expect(() => user.changeName('X')).toThrow(ValidationException);
    });
  });

  describe('user.changeEmail()', () => {
    it('updates the email', () => {
      const user = User.create({ id: validId, name: 'Alice', email: 'alice@example.com' });
      user.changeEmail('newalice@example.com');
      expect(user.email.value).toBe('newalice@example.com');
    });

    it('throws ValidationException for an invalid new email', () => {
      const user = User.create({ id: validId, name: 'Alice', email: 'alice@example.com' });
      expect(() => user.changeEmail('bad-email')).toThrow(ValidationException);
    });
  });
});
