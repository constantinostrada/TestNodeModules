import type { CategoryValue } from '@/domain/value-objects/Category';

/**
 * Data Transfer Objects — Product
 *
 * Rules:
 *  - DTOs may only contain primitive types or other DTOs.
 *  - Domain entities/value objects must NEVER appear in a DTO.
 */

/**
 * Derived stock status — computed from the domain Stock value object.
 * Exposing it as a pre-computed flag keeps the UI free of business rules
 * (no hard-coded "quantity < 5" magic numbers in presentation code).
 */
export type StockStatus = 'out' | 'critical' | 'ok';

export interface ProductDto {
  id: string;
  sku: string;
  name: string;
  brand: string;
  /** Decimal amount, e.g. 19.99 */
  priceAmount: number;
  /** 3-letter ISO currency code, e.g. "USD" */
  priceCurrency: string;
  stock: number;
  stockStatus: StockStatus;
  category: CategoryValue;
  createdAt: string; // ISO-8601
  updatedAt: string;
}

export interface GetProductByIdDto {
  id: string;
}
