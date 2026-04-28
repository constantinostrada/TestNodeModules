import { UniqueId } from '@/domain/value-objects/UniqueId';
import { NotFoundException } from '@/domain/exceptions/NotFoundException';
import type { IUserRepository } from '@/domain/repositories/IUserRepository';
import type { GetUserByIdDto, UserDto } from '../dtos/UserDto';
import { UserMapper } from '../mappers/UserMapper';
import type { ILogger } from '../ports/ILogger';

/**
 * Use Case — GetUserByIdUseCase
 *
 * Retrieves a single User by ID and returns it as a DTO.
 * Throws NotFoundException (domain exception) if the user doesn't exist.
 */
export class GetUserByIdUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly logger: ILogger,
  ) {}

  async execute(dto: GetUserByIdDto): Promise<UserDto> {
    this.logger.info('GetUserByIdUseCase: starting', { id: dto.id });

    const id = new UniqueId(dto.id);
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException('User', dto.id);
    }

    return UserMapper.toDto(user);
  }
}
