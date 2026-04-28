import { type NextRequest } from 'next/server';
import { container } from '@/infrastructure/container';
import { created, handleError, ok } from '@/interfaces/http/helpers/apiResponse';
import type { CreateUserDto } from '@/application/dtos/UserDto';

/**
 * Route Handler — /api/users
 *
 * GET  /api/users        → list all users
 * POST /api/users        → create a new user
 *
 * Responsibilities of this file:
 *  ✅ Parse & validate request shape (not business rules)
 *  ✅ Call the appropriate use case
 *  ✅ Serialize the result / error into an HTTP response
 *  ❌ NO business logic
 *  ❌ NO direct repository / DB calls
 */

/** GET /api/users */
export async function GET(): Promise<Response> {
  try {
    const users = await container.getAllUsers.execute();
    return ok(users);
  } catch (error) {
    return handleError(error);
  }
}

/** POST /api/users */
export async function POST(request: NextRequest): Promise<Response> {
  try {
    const body = (await request.json()) as Partial<CreateUserDto>;

    // Schema-level validation (not business validation)
    if (!body.name || typeof body.name !== 'string') {
      return handleError(new Error('Field "name" is required and must be a string.'));
    }
    if (!body.email || typeof body.email !== 'string') {
      return handleError(new Error('Field "email" is required and must be a string.'));
    }

    const dto: CreateUserDto = { name: body.name, email: body.email };
    const user = await container.createUser.execute(dto);
    return created(user);
  } catch (error) {
    return handleError(error);
  }
}
