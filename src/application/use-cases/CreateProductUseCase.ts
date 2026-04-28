import { Product } from '@/domain/entities/Product';
import type { IProductRepository } from '@/domain/repositories/IProductRepository';
import { ProductUniquenessService } from '@/domain/services/ProductUniquenessService';
import { Sku } from '@/domain/value-objects/Sku';
import type { CreateProductDto, ProductDto } from '../dtos/ProductDto';
import { ProductMapper } from '../mappers/ProductMapper';
import type { IIdGenerator } from '../ports/IIdGenerator';
import type { ILogger } from '../ports/ILogger';

/**
 * Use Case — CreateProductUseCase
 *
 * Orchestrates product creation:
 *   1. Validate the SKU format (via Sku value object)
 *   2. Enforce SKU uniqueness (domain service → ConflictException/409)
 *   3. Build the Product aggregate (entity factory validates every field)
 *   4. Persist and return a DTO
 *
 * Contains NO business logic — all rules live on the value objects,
 * entity, and domain service. Contains NO persistence details.
 *
 * Input (`CreateProductDto`) uses `unknown` for every user-supplied
 * field so that validation is enforced at the domain boundary even
 * when the caller is a public, untrusted endpoint.
 */
export class CreateProductUseCase {
  constructor(
    private readonly productRepository: IProductRepository,
    private readonly idGenerator: IIdGenerator,
    private readonly logger: ILogger,
  ) {}

  async execute(dto: CreateProductDto): Promise<ProductDto> {
    // Construct the Sku VO first: this enforces format rules (409 vs 422
    // are distinct concerns — a malformed SKU is a validation error,
    // not a conflict).
    const sku = new Sku(dto.sku);

    this.logger.info('CreateProductUseCase: starting', { sku: sku.value });

    // Uniqueness check — throws ConflictException (→ HTTP 409)
    const uniquenessService = new ProductUniquenessService(this.productRepository);
    await uniquenessService.assertSkuIsUnique(sku);

    // Entity factory validates name, brand, price, stock, category
    const product = Product.create({
      id: this.idGenerator.generate(),
      sku: sku.value,
      name: dto.name,
      brand: dto.brand,
      price: dto.price,
      stock: dto.stock,
      category: dto.category,
    });

    await this.productRepository.save(product);

    this.logger.info('CreateProductUseCase: product created', {
      id: product.id.value,
      sku: product.sku.value,
    });

    return ProductMapper.toDto(product);
  }
}
