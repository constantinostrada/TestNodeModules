import { CreateUserUseCase } from '../CreateUserUseCase';
import { InMemoryUserRepository } from '@/infrastructure/repositories/InMemoryUserRepository';
import { UuidGenerator } from '@/infrastructure/id/UuidGenerator';
import { ConsoleLogger } from '@/infrastructure/logger/ConsoleLogger';
import { ValidationException } from '@/domain/exceptions/ValidationException';

/**
 * Integration-style test: wires real infrastructure stubs to the use case.
 * No mocks — InMemoryUserRepository IS the test double.
 */
describe('CreateUserUseCase', () => {
  let repository: InMemoryUserRepository;
  let useCase: CreateUserUseCase;

  beforeEach(() => {
    repository = new InMemoryUserRepository();
    useCase = new CreateUserUseCase(repository, new UuidGenerator(), new ConsoleLogger());
  });

  it('creates a user and returns a DTO', async () => {
    const dto = await useCase.execute({ name: 'Alice Smith', email: 'alice@example.com' });

    expect(dto.name).toBe('Alice Smith');
    expect(dto.email).toBe('alice@example.com');
    expect(dto.id).toBeDefined();
    expect(dto.createdAt).toBeDefined();
  });

  it('persists the user in the repository', async () => {
    await useCase.execute({ name: 'Bob Jones', email: 'bob@example.com' });
    expect(repository.count()).toBe(1);
  });

  it('throws ValidationException when email is already taken', async () => {
    await useCase.execute({ name: 'Alice Smith', email: 'alice@example.com' });

    await expect(
      useCase.execute({ name: 'Another Alice', email: 'alice@example.com' }),
    ).rejects.toThrow(ValidationException);
  });

  it('throws ValidationException for an invalid email format', async () => {
    await expect(useCase.execute({ name: 'Alice', email: 'not-an-email' })).rejects.toThrow(
      ValidationException,
    );
  });

  it('throws ValidationException for a name that is too short', async () => {
    await expect(
      useCase.execute({ name: 'A', email: 'alice@example.com' }),
    ).rejects.toThrow(ValidationException);
  });
});
