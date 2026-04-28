import type { IUserRepository } from '../repositories/IUserRepository';
import { Email } from '../value-objects/Email';
import { ValidationException } from '../exceptions/ValidationException';

/**
 * Domain Service — UserUniquenessService
 *
 * Cross-entity business rule: no two users may share the same email address.
 * This rule cannot live on a single User entity because it requires querying
 * all existing users — a side-effectful operation expressed here as a
 * repository call through the domain interface.
 */
export class UserUniquenessService {
  constructor(private readonly userRepository: IUserRepository) {}

  /**
   * Throws ValidationException if `email` is already taken by another user.
   *
   * @param email  - raw email string to check
   * @param excludeId - optional user ID to exclude (for update scenarios)
   */
  async assertEmailIsUnique(email: string, excludeId?: string): Promise<void> {
    const emailVO = new Email(email);
    const existing = await this.userRepository.findByEmail(emailVO);

    if (existing && existing.id.value !== excludeId) {
      throw new ValidationException('email', `The email address "${email}" is already in use.`);
    }
  }
}
