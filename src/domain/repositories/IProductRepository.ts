import type { Product } from '../entities/Product';
import type { UniqueId } from '../value-objects/UniqueId';
import type { Sku } from '../value-objects/Sku';

/**
 * Repository Interface — IProductRepository
 *
 * Persistence contract for the Product aggregate.
 * Lives in domain so the application layer can depend on it without
 * knowing anything about the underlying storage mechanism.
 */
export interface IProductRepository {
  /** Persist a new Product or update an existing one (upsert). */
  save(product: Product): Promise<void>;

  /** Retrieve a Product by its unique identifier. Returns null if not found. */
  findById(id: UniqueId): Promise<Product | null>;

  /** Retrieve a Product by SKU (case-insensitive via the Sku value object). */
  findBySku(sku: Sku): Promise<Product | null>;

  /** Remove a Product from persistence. */
  delete(id: UniqueId): Promise<void>;

  /** List all products — should be paginated in a real application. */
  findAll(): Promise<Product[]>;
}
