import type { Product } from '@/domain/entities/Product';
import type { ProductDto } from '../dtos/ProductDto';

/**
 * Mapper — ProductMapper
 *
 * Converts Product domain entities into ProductDto instances.
 * Centralising this here keeps use cases free of boilerplate.
 */
export class ProductMapper {
  /** Maps a domain Product entity → ProductDto. */
  static toDto(product: Product): ProductDto {
    return {
      id: product.id.value,
      sku: product.sku.value,
      name: product.name.value,
      brand: product.brand.value,
      price: product.price.value,
      stock: product.stock.value,
      category: product.category.value,
      createdAt: product.createdAt.toISOString(),
      updatedAt: product.updatedAt.toISOString(),
    };
  }
}
