/**
 * Data Transfer Objects — Product
 *
 * Plain data structures that cross the boundary between the application
 * layer and the interfaces/infrastructure layers. No behaviour, no
 * domain types. Primitives only.
 */

/** Returned by use cases to callers. */
export interface ProductDto {
  id: string;
  sku: string;
  name: string;
  brand: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string; // ISO-8601
  updatedAt: string;
}

/**
 * Input for CreateProductUseCase.
 *
 * All fields typed as `unknown` so the use case can perform defensive
 * validation on input that originated outside of our trust boundary
 * (public HTTP endpoint, message queue, etc.). Do not widen to `any`.
 */
export interface CreateProductDto {
  sku: unknown;
  name: unknown;
  brand: unknown;
  price: unknown;
  stock: unknown;
  category: unknown;
}
