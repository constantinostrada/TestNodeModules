import { type NextRequest } from 'next/server';
import { container } from '@/infrastructure/container';
import { handleError, ok } from '@/interfaces/http/helpers/apiResponse';
import type { ListProductsFilterDto } from '@/application/dtos/ProductDto';

/**
 * Route Handler — /api/products
 *
 * GET /api/products
 *   Lists all inventory products.
 *
 * Supported query-string filters (all optional, case-insensitive):
 *   - name     → substring match on product name
 *   - sku      → exact match on SKU
 *   - category → exact match on category
 *
 * Response shape (wrapped by `ok`):
 *   {
 *     success: true,
 *     data: {
 *       items: ProductDto[],
 *       total: number,                 // items.length
 *       criticalStockCount: number     // items with stock < 5
 *     }
 *   }
 *
 * Responsibilities of this file:
 *  ✅ Parse & validate request shape (not business rules)
 *  ✅ Call the appropriate use case
 *  ✅ Serialize the result / error into an HTTP response
 *  ❌ NO business logic
 *  ❌ NO direct repository / DB calls
 */
export async function GET(request: NextRequest): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url);

    const filters: ListProductsFilterDto = {
      name: searchParams.get('name') ?? undefined,
      sku: searchParams.get('sku') ?? undefined,
      category: searchParams.get('category') ?? undefined,
    };

    const result = await container.listProducts.execute(filters);
    return ok(result);
  } catch (error) {
    return handleError(error);
  }
}
