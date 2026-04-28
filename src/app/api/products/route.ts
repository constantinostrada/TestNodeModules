import { container } from '@/infrastructure/container';
import { handleError, ok } from '@/interfaces/http/helpers/apiResponse';

/**
 * Route Handler — /api/products
 *
 * GET /api/products → list all products (inventory feed)
 *
 * Mirrors the shape of /api/users: thin handler, delegates to use case,
 * serialises through the shared apiResponse helpers.
 */

/** GET /api/products */
export async function GET(): Promise<Response> {
  try {
    const products = await container.getAllProducts.execute();
    return ok(products);
  } catch (error) {
    return handleError(error);
  }
}
