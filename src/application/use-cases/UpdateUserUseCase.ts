import { UniqueId } from '@/domain/value-objects/UniqueId';
import { NotFoundException } from '@/domain/exceptions/NotFoundException';
import type { IUserRepository } from '@/domain/repositories/IUserRepository';
import { UserUniquenessService } from '@/domain/services/UserUniquenessService';
import type { UpdateUserDto, UserDto } from '../dtos/UserDto';
import { UserMapper } from '../mappers/UserMapper';
import type { ILogger } from '../ports/ILogger';

/**
 * Use Case — UpdateUserUseCase
 *
 * Updates a User's mutable fields (name, email).
 * Enforces uniqueness when the email is being changed.
 */
export class UpdateUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly logger: ILogger,
  ) {}

  async execute(dto: UpdateUserDto): Promise<UserDto> {
    this.logger.info('UpdateUserUseCase: starting', { id: dto.id });

    const id = new UniqueId(dto.id);
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException('User', dto.id);
    }

    // Only validate uniqueness when the email is actually changing
    if (dto.email && dto.email !== user.email.value) {
      const uniquenessService = new UserUniquenessService(this.userRepository);
      await uniquenessService.assertEmailIsUnique(dto.email, dto.id);
      user.changeEmail(dto.email);
    }

    if (dto.name) {
      user.changeName(dto.name);
    }

    await this.userRepository.save(user);

    this.logger.info('UpdateUserUseCase: user updated', { id: dto.id });

    return UserMapper.toDto(user);
  }
}
