import type { IUserRepository } from '@/domain/repositories/IUserRepository';
import type { UserDto } from '../dtos/UserDto';
import { UserMapper } from '../mappers/UserMapper';
import type { ILogger } from '../ports/ILogger';

/**
 * Use Case — GetAllUsersUseCase
 *
 * Returns all persisted users as a list of DTOs.
 *
 * In production, extend this use case with pagination/filtering DTOs
 * rather than returning an unbounded list.
 */
export class GetAllUsersUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly logger: ILogger,
  ) {}

  async execute(): Promise<UserDto[]> {
    this.logger.info('GetAllUsersUseCase: starting');

    const users = await this.userRepository.findAll();

    return UserMapper.toDtoList(users);
  }
}
