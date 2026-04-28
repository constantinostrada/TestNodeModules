import { User, type UserProps } from '@/domain/entities/User';
import type { IUserRepository } from '@/domain/repositories/IUserRepository';
import { UniqueId } from '@/domain/value-objects/UniqueId';
import { Email } from '@/domain/value-objects/Email';
import { UserName } from '@/domain/value-objects/UserName';

/**
 * Infrastructure — InMemoryUserRepository
 *
 * A volatile, in-memory implementation of IUserRepository.
 *
 * Use cases:
 *  - Development / local running without a real database
 *  - Unit and integration tests (fast, zero setup)
 *
 * Replace (or supplement) with a real DB-backed repository for production.
 * The interface contract guarantees drop-in substitution.
 */
export class InMemoryUserRepository implements IUserRepository {
  /** Internal store keyed by user ID string */
  private readonly store = new Map<string, SerializedUser>();

  async save(user: User): Promise<void> {
    this.store.set(user.id.value, serialize(user));
  }

  async findById(id: UniqueId): Promise<User | null> {
    const record = this.store.get(id.value);
    return record ? deserialize(record) : null;
  }

  async findByEmail(email: Email): Promise<User | null> {
    for (const record of this.store.values()) {
      if (record.email === email.value) {
        return deserialize(record);
      }
    }
    return null;
  }

  async delete(id: UniqueId): Promise<void> {
    this.store.delete(id.value);
  }

  async findAll(): Promise<User[]> {
    return Array.from(this.store.values()).map(deserialize);
  }

  /** Test helper — clears all stored users. */
  clear(): void {
    this.store.clear();
  }

  /** Test helper — returns the current count of stored users. */
  count(): number {
    return this.store.size;
  }
}

// ─── Internal serialization ───────────────────────────────────────────────────
// Keeps raw primitives in the store so there are no shared mutable objects.

interface SerializedUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

function serialize(user: User): SerializedUser {
  return {
    id: user.id.value,
    name: user.name.value,
    email: user.email.value,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

function deserialize(record: SerializedUser): User {
  const props: UserProps = {
    id: new UniqueId(record.id),
    name: new UserName(record.name),
    email: new Email(record.email),
    createdAt: new Date(record.createdAt),
    updatedAt: new Date(record.updatedAt),
  };
  return User.reconstitute(props);
}
