/**
 * Data Transfer Objects — User
 *
 * DTOs are plain data structures (no behaviour) that cross the boundary
 * between the application layer and the interfaces/infrastructure layers.
 *
 * Rules:
 *  - DTOs may only contain primitive types or other DTOs.
 *  - Domain entities/value objects must NEVER appear in a DTO.
 */

/** Returned by use cases to callers. */
export interface UserDto {
  id: string;
  name: string;
  email: string;
  createdAt: string; // ISO-8601 string — no Date objects cross layer boundaries
  updatedAt: string;
}

/** Input for CreateUserUseCase. */
export interface CreateUserDto {
  name: string;
  email: string;
}

/** Input for UpdateUserUseCase. */
export interface UpdateUserDto {
  id: string;
  name?: string;
  email?: string;
}

/** Input for GetUserByIdUseCase. */
export interface GetUserByIdDto {
  id: string;
}

/** Input for DeleteUserUseCase. */
export interface DeleteUserDto {
  id: string;
}
