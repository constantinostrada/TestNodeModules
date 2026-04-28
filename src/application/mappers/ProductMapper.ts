import type { Product } from '@/domain/entities/Product';
import type { ProductDto, StockStatus } from '../dtos/ProductDto';

/**
 * Mapper — ProductMapper
 *
 * Converts between the Product domain entity and ProductDto.
 * Also projects the domain-derived stock status into a primitive flag
 * so that UI code never needs to import domain classes.
 */
export class ProductMapper {
  static toDto(product: Product): ProductDto {
    return {
      id: product.id.value,
      sku: product.sku.value,
      name: product.name.value,
      brand: product.brand.value,
      priceAmount: product.price.amount,
      priceCurrency: product.price.currency,
      stock: product.stock.quantity,
      stockStatus: ProductMapper.resolveStatus(product),
      category: product.category.value,
      createdAt: product.createdAt.toISOString(),
      updatedAt: product.updatedAt.toISOString(),
    };
  }

  static toDtoList(products: Product[]): ProductDto[] {
    return products.map(ProductMapper.toDto);
  }

  private static resolveStatus(product: Product): StockStatus {
    if (product.stock.isOutOfStock()) return 'out';
    if (product.stock.isCritical()) return 'critical';
    return 'ok';
  }
}
