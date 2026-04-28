import { UniqueId } from '@/domain/value-objects/UniqueId';
import { NotFoundException } from '@/domain/exceptions/NotFoundException';
import type { IUserRepository } from '@/domain/repositories/IUserRepository';
import type { DeleteUserDto } from '../dtos/UserDto';
import type { ILogger } from '../ports/ILogger';

/**
 * Use Case — DeleteUserUseCase
 *
 * Removes a User from the system. Throws NotFoundException if the
 * user does not exist (guard-against-phantom-delete pattern).
 */
export class DeleteUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly logger: ILogger,
  ) {}

  async execute(dto: DeleteUserDto): Promise<void> {
    this.logger.info('DeleteUserUseCase: starting', { id: dto.id });

    const id = new UniqueId(dto.id);
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException('User', dto.id);
    }

    await this.userRepository.delete(id);

    this.logger.info('DeleteUserUseCase: user deleted', { id: dto.id });
  }
}
