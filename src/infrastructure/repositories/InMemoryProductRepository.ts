import { Product, type ProductProps } from '@/domain/entities/Product';
import type { IProductRepository } from '@/domain/repositories/IProductRepository';
import { Brand } from '@/domain/value-objects/Brand';
import { Category } from '@/domain/value-objects/Category';
import { Price } from '@/domain/value-objects/Price';
import { ProductName } from '@/domain/value-objects/ProductName';
import { Sku } from '@/domain/value-objects/Sku';
import { Stock } from '@/domain/value-objects/Stock';
import { UniqueId } from '@/domain/value-objects/UniqueId';

/**
 * Infrastructure — InMemoryProductRepository
 *
 * Volatile, in-memory IProductRepository. Useful for development and tests.
 * A production deployment should substitute a DB-backed implementation.
 */
export class InMemoryProductRepository implements IProductRepository {
  /** Primary store keyed by product ID. */
  private readonly store = new Map<string, SerializedProduct>();
  /** Secondary index: SKU → product ID, for O(1) uniqueness lookups. */
  private readonly skuIndex = new Map<string, string>();

  async save(product: Product): Promise<void> {
    const record = serialize(product);

    // Keep the SKU index consistent on updates
    const previous = this.store.get(record.id);
    if (previous && previous.sku !== record.sku) {
      this.skuIndex.delete(previous.sku);
    }

    this.store.set(record.id, record);
    this.skuIndex.set(record.sku, record.id);
  }

  async findById(id: UniqueId): Promise<Product | null> {
    const record = this.store.get(id.value);
    return record ? deserialize(record) : null;
  }

  async findBySku(sku: Sku): Promise<Product | null> {
    const id = this.skuIndex.get(sku.value);
    if (!id) return null;
    const record = this.store.get(id);
    return record ? deserialize(record) : null;
  }

  /** Test helper — clears all stored products. */
  clear(): void {
    this.store.clear();
    this.skuIndex.clear();
  }

  /** Test helper — returns the current count of stored products. */
  count(): number {
    return this.store.size;
  }
}

// ─── Internal serialization ───────────────────────────────────────────────────

interface SerializedProduct {
  id: string;
  sku: string;
  name: string;
  brand: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

function serialize(product: Product): SerializedProduct {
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

function deserialize(record: SerializedProduct): Product {
  const props: ProductProps = {
    id: new UniqueId(record.id),
    sku: new Sku(record.sku),
    name: new ProductName(record.name),
    brand: new Brand(record.brand),
    price: new Price(record.price),
    stock: new Stock(record.stock),
    category: new Category(record.category),
    createdAt: new Date(record.createdAt),
    updatedAt: new Date(record.updatedAt),
  };
  return Product.reconstitute(props);
}
