import type { Product } from '@/domain/entities/Product';
import type { ProductDto } from '../dtos/ProductDto';

/**
 * Mapper — ProductMapper
 *
 * Converts between the Product domain entity and ProductDto.
 * Centralising this here means use cases never have to do the mapping
 * inline.
 */
export class ProductMapper {
  /** Maps a domain Product → ProductDto (safe for callers outside the app layer). */
  static toDto(product: Product): ProductDto {
    return {
      id: product.id.value,
      sku: product.sku.value,
      name: product.name.value,
      brand: product.brand.value,
      price: product.price.amount,
      stock: product.stock.value,
      category: product.category.value,
    };
  }

  /** Maps an array of Product entities → ProductDto[]. */
  static toDtoList(products: Product[]): ProductDto[] {
    return products.map(ProductMapper.toDto);
  }
}
