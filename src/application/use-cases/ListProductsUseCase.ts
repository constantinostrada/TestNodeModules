import type { IProductRepository, ProductListFilters } from '@/domain/repositories/IProductRepository';
import type { ListProductsFilterDto, ProductListDto } from '../dtos/ProductDto';
import { ProductMapper } from '../mappers/ProductMapper';
import type { ILogger } from '../ports/ILogger';

/**
 * Use Case — ListProductsUseCase
 *
 * Returns the full inventory, optionally narrowed by `name`, `sku`
 * and/or `category` filters coming from the HTTP query-string.
 *
 * Along with the items it returns:
 *  - `total`              → number of items after filtering
 *  - `criticalStockCount` → how many of those are below the critical
 *                           stock threshold (< 5), as defined by the
 *                           Stock value object.
 *
 * The use case knows NOTHING about HTTP — filters arrive as a plain
 * DTO and the response is a plain DTO too.
 */
export class ListProductsUseCase {
  constructor(
    private readonly productRepository: IProductRepository,
    private readonly logger: ILogger,
  ) {}

  async execute(filters: ListProductsFilterDto = {}): Promise<ProductListDto> {
    this.logger.info('ListProductsUseCase: starting', { filters });

    // Normalise empty-string filters to `undefined` so the repository
    // receives a clean, intent-revealing object.
    const repoFilters: ProductListFilters = {
      name: normalise(filters.name),
      sku: normalise(filters.sku),
      category: normalise(filters.category),
    };

    const products = await this.productRepository.findAll(repoFilters);

    const items = ProductMapper.toDtoList(products);
    const criticalStockCount = products.reduce(
      (acc, product) => acc + (product.hasCriticalStock() ? 1 : 0),
      0,
    );

    return {
      items,
      total: items.length,
      criticalStockCount,
    };
  }
}

function normalise(value: string | undefined): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed.length === 0 ? undefined : trimmed;
}
