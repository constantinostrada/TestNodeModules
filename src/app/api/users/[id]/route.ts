import { type NextRequest } from 'next/server';
import { container } from '@/infrastructure/container';
import { handleError, noContent, ok } from '@/interfaces/http/helpers/apiResponse';
import type { UpdateUserDto } from '@/application/dtos/UserDto';

/**
 * Route Handler — /api/users/[id]
 *
 * GET    /api/users/:id  → fetch a single user
 * PATCH  /api/users/:id  → update name and/or email
 * DELETE /api/users/:id  → remove a user
 */

interface RouteContext {
  params: { id: string };
}

/** GET /api/users/:id */
export async function GET(_req: NextRequest, { params }: RouteContext): Promise<Response> {
  try {
    const user = await container.getUserById.execute({ id: params.id });
    return ok(user);
  } catch (error) {
    return handleError(error);
  }
}

/** PATCH /api/users/:id */
export async function PATCH(request: NextRequest, { params }: RouteContext): Promise<Response> {
  try {
    const body = (await request.json()) as Partial<UpdateUserDto>;

    const dto: UpdateUserDto = {
      id: params.id,
      ...(body.name && { name: body.name }),
      ...(body.email && { email: body.email }),
    };

    const user = await container.updateUser.execute(dto);
    return ok(user);
  } catch (error) {
    return handleError(error);
  }
}

/** DELETE /api/users/:id */
export async function DELETE(_req: NextRequest, { params }: RouteContext): Promise<Response> {
  try {
    await container.deleteUser.execute({ id: params.id });
    return noContent();
  } catch (error) {
    return handleError(error);
  }
}
