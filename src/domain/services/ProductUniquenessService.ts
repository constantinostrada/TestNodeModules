import { ConflictException } from '../exceptions/ConflictException';
import type { IProductRepository } from '../repositories/IProductRepository';
import { Sku } from '../value-objects/Sku';

/**
 * Domain Service — ProductUniquenessService
 *
 * Cross-entity invariant: no two products may share the same SKU.
 * This rule cannot live on the Product entity because it requires
 * querying the repository — a side-effectful operation exposed here
 * through the domain interface.
 *
 * Throws ConflictException (mapped to HTTP 409) when the rule is broken.
 */
export class ProductUniquenessService {
  constructor(private readonly productRepository: IProductRepository) {}

  /**
   * @param sku - a valid Sku value object (already format-validated)
   * @throws ConflictException if another product already owns this SKU
   */
  async assertSkuIsUnique(sku: Sku): Promise<void> {
    const existing = await this.productRepository.findBySku(sku);
    if (existing) {
      throw new ConflictException(
        'Product',
        sku.value,
        `A product with SKU "${sku.value}" already exists.`,
      );
    }
  }
}
