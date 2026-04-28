import { InMemoryUserRepository } from '../InMemoryUserRepository';
import { User } from '@/domain/entities/User';
import { UniqueId } from '@/domain/value-objects/UniqueId';
import { Email } from '@/domain/value-objects/Email';

const id1 = '550e8400-e29b-41d4-a716-446655440000';
const id2 = '660e8400-e29b-41d4-a716-446655440000';

function makeUser(id: string, name: string, email: string): User {
  return User.create({ id, name, email });
}

describe('InMemoryUserRepository', () => {
  let repo: InMemoryUserRepository;

  beforeEach(() => {
    repo = new InMemoryUserRepository();
  });

  it('saves and retrieves a user by ID', async () => {
    const user = makeUser(id1, 'Alice Smith', 'alice@example.com');
    await repo.save(user);

    const found = await repo.findById(new UniqueId(id1));
    expect(found).not.toBeNull();
    expect(found?.email.value).toBe('alice@example.com');
  });

  it('returns null when user ID does not exist', async () => {
    const result = await repo.findById(new UniqueId(id1));
    expect(result).toBeNull();
  });

  it('saves and retrieves a user by email', async () => {
    const user = makeUser(id1, 'Alice Smith', 'alice@example.com');
    await repo.save(user);

    const found = await repo.findByEmail(new Email('alice@example.com'));
    expect(found?.id.value).toBe(id1);
  });

  it('returns null when email does not exist', async () => {
    const result = await repo.findByEmail(new Email('ghost@example.com'));
    expect(result).toBeNull();
  });

  it('overwrites an existing user on save (upsert)', async () => {
    const user = makeUser(id1, 'Alice Smith', 'alice@example.com');
    await repo.save(user);

    user.changeName('Alice Wonderland');
    await repo.save(user);

    const found = await repo.findById(new UniqueId(id1));
    expect(found?.name.value).toBe('Alice Wonderland');
    expect(repo.count()).toBe(1);
  });

  it('deletes a user', async () => {
    const user = makeUser(id1, 'Alice Smith', 'alice@example.com');
    await repo.save(user);
    await repo.delete(new UniqueId(id1));

    expect(repo.count()).toBe(0);
  });

  it('findAll returns all stored users', async () => {
    await repo.save(makeUser(id1, 'Alice Smith', 'alice@example.com'));
    await repo.save(makeUser(id2, 'Bob Jones', 'bob@example.com'));

    const all = await repo.findAll();
    expect(all).toHaveLength(2);
  });
});
