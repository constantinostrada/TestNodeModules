import type { User } from '@/domain/entities/User';
import type { UserDto } from '../dtos/UserDto';

/**
 * Mapper — UserMapper
 *
 * Converts between the User domain entity and UserDto.
 * Centralising this here means use cases never have to do the mapping inline.
 */
export class UserMapper {
  /**
   * Maps a domain User entity → UserDto (safe for callers outside the app layer).
   */
  static toDto(user: User): UserDto {
    return {
      id: user.id.value,
      name: user.name.value,
      email: user.email.value,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }

  /**
   * Maps an array of User entities → UserDto[].
   */
  static toDtoList(users: User[]): UserDto[] {
    return users.map(UserMapper.toDto);
  }
}
