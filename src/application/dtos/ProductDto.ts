/**
 * Data Transfer Objects — Product
 *
 * Plain data structures (no behaviour) that cross the boundary between
 * the application layer and the interfaces/infrastructure layers.
 *
 * Rules:
 *  - DTOs may only contain primitive types or other DTOs.
 *  - Domain entities/value objects must NEVER appear in a DTO.
 */

/** Single inventory product returned by use cases to callers. */
export interface ProductDto {
  id: string;
  sku: string;
  name: string;
  brand: string;
  /** Decimal amount — e.g. 19.99. Two decimal places. */
  price: number;
  /** Units available in stock. Always >= 0. */
  stock: number;
  category: string;
}

/** Input filters for ListProductsUseCase. All fields optional. */
export interface ListProductsFilterDto {
  name?: string;
  sku?: string;
  category?: string;
}

/** Output shape for ListProductsUseCase — includes counters. */
export interface ProductListDto {
  items: ProductDto[];
  /** Total number of items returned (post-filter). */
  total: number;
  /**
   * Number of returned items whose stock is below the critical
   * threshold (strictly less than 5).
   */
  criticalStockCount: number;
}
