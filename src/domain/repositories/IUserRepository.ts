import type { User } from '../entities/User';
import type { UniqueId } from '../value-objects/UniqueId';
import type { Email } from '../value-objects/Email';

/**
 * Repository Interface — IUserRepository
 *
 * Describes the persistence contract for the User aggregate.
 * This lives in domain so that the application layer can depend on it
 * without knowing anything about the underlying storage mechanism.
 *
 * The infrastructure layer provides the concrete implementation.
 */
export interface IUserRepository {
  /** Persist a new User or update an existing one (upsert). */
  save(user: User): Promise<void>;

  /** Retrieve a User by its unique identifier. Returns null if not found. */
  findById(id: UniqueId): Promise<User | null>;

  /** Retrieve a User by email address. Returns null if not found. */
  findByEmail(email: Email): Promise<User | null>;

  /** Remove a User from persistence. */
  delete(id: UniqueId): Promise<void>;

  /** List all users — should be paginated in a real application. */
  findAll(): Promise<User[]>;
}
