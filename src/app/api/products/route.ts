import { type NextRequest } from 'next/server';
import { container } from '@/infrastructure/container';
import { created, handleError } from '@/interfaces/http/helpers/apiResponse';
import { ValidationException } from '@/domain/exceptions/ValidationException';
import type { CreateProductDto } from '@/application/dtos/ProductDto';

/**
 * Route Handler — /api/products
 *
 * POST /api/products  → create a new product
 *
 * This endpoint is PUBLIC and receives untrusted input. Responsibilities:
 *  ✅ Parse the request body defensively (malformed JSON, wrong root shape)
 *  ✅ Shape-check fields before handing off to the use case
 *  ✅ Delegate all business validation to the domain layer
 *  ✅ Let handleError map domain exceptions to HTTP status codes
 *      - ValidationException    → 422 (bad SKU format, price ≤ 0, stock < 0, etc.)
 *      - ConflictException      → 409 (SKU already exists)
 *      - Other DomainException  → 400
 *      - Unknown                → 500 (internals redacted in production)
 *  ❌ NO business logic here
 *  ❌ NO direct repository calls
 */

/** Safe JSON parser — any parse failure surfaces as a 422 validation error. */
async function parseJsonBody(request: NextRequest): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new ValidationException('body', 'Request body must be valid JSON.');
  }
}

/** Type guard: narrow `unknown` to a plain object (non-null, non-array). */
function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** POST /api/products */
export async function POST(request: NextRequest): Promise<Response> {
  try {
    const raw = await parseJsonBody(request);

    if (!isPlainObject(raw)) {
      throw new ValidationException('body', 'Request body must be a JSON object.');
    }

    // Do NOT coerce, default, or trim here — hand the raw values to the
    // domain layer, which owns validation. We only pick known keys so that
    // unexpected fields (e.g. injection attempts against downstream systems)
    // never reach the use case.
    const dto: CreateProductDto = {
      sku: raw.sku,
      name: raw.name,
      brand: raw.brand,
      price: raw.price,
      stock: raw.stock,
      category: raw.category,
    };

    const product = await container.createProduct.execute(dto);
    return created(product);
  } catch (error) {
    return handleError(error);
  }
}
