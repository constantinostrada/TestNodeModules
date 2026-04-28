import { User } from '@/domain/entities/User';
import type { IUserRepository } from '@/domain/repositories/IUserRepository';
import { UserUniquenessService } from '@/domain/services/UserUniquenessService';
import type { CreateUserDto, UserDto } from '../dtos/UserDto';
import { UserMapper } from '../mappers/UserMapper';
import type { IIdGenerator } from '../ports/IIdGenerator';
import type { ILogger } from '../ports/ILogger';

/**
 * Use Case — CreateUserUseCase
 *
 * Orchestrates the creation of a new User:
 *  1. Validate email uniqueness (domain service)
 *  2. Generate a new unique ID (port)
 *  3. Create the User aggregate (entity factory)
 *  4. Persist it (repository)
 *  5. Return a UserDto
 *
 * Contains NO business logic — rules live in domain.
 * Contains NO persistence details — those live in infrastructure.
 */
export class CreateUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly idGenerator: IIdGenerator,
    private readonly logger: ILogger,
  ) {}

  async execute(dto: CreateUserDto): Promise<UserDto> {
    this.logger.info('CreateUserUseCase: starting', { email: dto.email });

    // Domain service enforces the uniqueness invariant
    const uniquenessService = new UserUniquenessService(this.userRepository);
    await uniquenessService.assertEmailIsUnique(dto.email);

    // Entity factory validates name + email via value objects
    const user = User.create({
      id: this.idGenerator.generate(),
      name: dto.name,
      email: dto.email,
    });

    await this.userRepository.save(user);

    this.logger.info('CreateUserUseCase: user created', { id: user.id.value });

    return UserMapper.toDto(user);
  }
}
