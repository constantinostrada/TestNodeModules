import { GetUserByIdUseCase } from '../GetUserByIdUseCase';
import { CreateUserUseCase } from '../CreateUserUseCase';
import { InMemoryUserRepository } from '@/infrastructure/repositories/InMemoryUserRepository';
import { UuidGenerator } from '@/infrastructure/id/UuidGenerator';
import { ConsoleLogger } from '@/infrastructure/logger/ConsoleLogger';
import { NotFoundException } from '@/domain/exceptions/NotFoundException';

describe('GetUserByIdUseCase', () => {
  let repository: InMemoryUserRepository;
  let createUser: CreateUserUseCase;
  let getUserById: GetUserByIdUseCase;
  const logger = new ConsoleLogger();

  beforeEach(() => {
    repository = new InMemoryUserRepository();
    createUser = new CreateUserUseCase(repository, new UuidGenerator(), logger);
    getUserById = new GetUserByIdUseCase(repository, logger);
  });

  it('returns a UserDto for an existing user', async () => {
    const created = await createUser.execute({ name: 'Alice Smith', email: 'alice@example.com' });
    const found = await getUserById.execute({ id: created.id });

    expect(found.id).toBe(created.id);
    expect(found.email).toBe('alice@example.com');
  });

  it('throws NotFoundException for a non-existent ID', async () => {
    const fakeId = '550e8400-e29b-41d4-a716-446655440000';
    await expect(getUserById.execute({ id: fakeId })).rejects.toThrow(NotFoundException);
  });
});
