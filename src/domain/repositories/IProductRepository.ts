import type { Product } from '../entities/Product';
import type { Sku } from '../value-objects/Sku';
import type { UniqueId } from '../value-objects/UniqueId';

/**
 * Repository Interface — IProductRepository
 *
 * Persistence contract for the Product aggregate.
 * Lives in the domain layer so application code can depend on it
 * without knowing the storage mechanism.
 */
export interface IProductRepository {
  /** Persist a new Product or update an existing one (upsert). */
  save(product: Product): Promise<void>;

  /** Retrieve a Product by its unique identifier. Returns null if not found. */
  findById(id: UniqueId): Promise<Product | null>;

  /** Retrieve a Product by its SKU. Returns null if not found. */
  findBySku(sku: Sku): Promise<Product | null>;
}
