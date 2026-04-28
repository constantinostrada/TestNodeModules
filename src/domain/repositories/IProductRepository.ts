import type { Product } from '../entities/Product';
import type { UniqueId } from '../value-objects/UniqueId';
import type { Sku } from '../value-objects/Sku';

/**
 * Repository Interface — IProductRepository
 *
 * Persistence contract for the Product aggregate.
 *
 * Lives in the domain layer so that application use cases can depend
 * on it without any knowledge of the underlying storage mechanism.
 */

/**
 * Optional filters applied at the persistence boundary when listing
 * products.  Keeping the filter object here (rather than inside a
 * use case) lets each repository implementation choose the most
 * efficient query strategy (SQL `WHERE`, index lookup, in-memory
 * scan, …) without leaking those details upward.
 *
 * All filters are case-insensitive.  `name` is a substring match;
 * `sku` and `category` are exact matches (after normalisation).
 */
export interface ProductListFilters {
  name?: string;
  sku?: string;
  category?: string;
}

export interface IProductRepository {
  /** Persist a new Product or update an existing one (upsert). */
  save(product: Product): Promise<void>;

  /** Retrieve a Product by its unique identifier. Returns null if not found. */
  findById(id: UniqueId): Promise<Product | null>;

  /** Retrieve a Product by SKU. Returns null if not found. */
  findBySku(sku: Sku): Promise<Product | null>;

  /** Remove a Product from persistence. */
  delete(id: UniqueId): Promise<void>;

  /**
   * List products, optionally narrowed by the supplied filters.
   * Implementations should return results in a stable order.
   */
  findAll(filters?: ProductListFilters): Promise<Product[]>;
}
