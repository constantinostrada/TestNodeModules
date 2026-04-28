import type { IProductRepository } from '@/domain/repositories/IProductRepository';
import type { ProductDto } from '../dtos/ProductDto';
import { ProductMapper } from '../mappers/ProductMapper';
import type { ILogger } from '../ports/ILogger';

/**
 * Use Case — GetAllProductsUseCase
 *
 * Returns all persisted products as a list of DTOs.
 *
 * Note: the inventory screen intentionally does client-side filtering/sorting
 * over the full list (via TanStack Table), so server-side filtering is not
 * required at this stage. In production, extend this use case with
 * pagination/filtering DTOs rather than returning an unbounded list.
 */
export class GetAllProductsUseCase {
  constructor(
    private readonly productRepository: IProductRepository,
    private readonly logger: ILogger,
  ) {}

  async execute(): Promise<ProductDto[]> {
    this.logger.info('GetAllProductsUseCase: starting');

    const products = await this.productRepository.findAll();

    return ProductMapper.toDtoList(products);
  }
}
