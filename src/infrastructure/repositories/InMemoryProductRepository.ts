import { Product, type ProductProps } from '@/domain/entities/Product';
import type {
  IProductRepository,
  ProductListFilters,
} from '@/domain/repositories/IProductRepository';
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
 * Volatile, in-memory implementation of IProductRepository.
 *
 * Use cases:
 *  - Local development without a real database
 *  - Unit & integration tests (fast, zero setup)
 *
 * Replace (or supplement) with a real DB-backed repository for
 * production.  The interface contract guarantees drop-in substitution.
 *
 * The store is seeded with a small, deterministic catalogue so the
 * `GET /api/products` endpoint is usable the moment the app boots.
 */
export class InMemoryProductRepository implements IProductRepository {
  /** Internal store keyed by product ID string. */
  private readonly store = new Map<string, SerializedProduct>();

  constructor(options: { seed?: boolean } = { seed: true }) {
    if (options.seed ?? true) {
      this.seed();
    }
  }

  async save(product: Product): Promise<void> {
    this.store.set(product.id.value, serialize(product));
  }

  async findById(id: UniqueId): Promise<Product | null> {
    const record = this.store.get(id.value);
    return record ? deserialize(record) : null;
  }

  async findBySku(sku: Sku): Promise<Product | null> {
    for (const record of this.store.values()) {
      if (record.sku === sku.value) {
        return deserialize(record);
      }
    }
    return null;
  }

  async delete(id: UniqueId): Promise<void> {
    this.store.delete(id.value);
  }

  async findAll(filters: ProductListFilters = {}): Promise<Product[]> {
    const nameNeedle = filters.name?.trim().toLowerCase();
    const skuNeedle = filters.sku?.trim().toUpperCase();
    const categoryNeedle = filters.category?.trim().toLowerCase();

    const matches: SerializedProduct[] = [];
    for (const record of this.store.values()) {
      if (nameNeedle && !record.name.toLowerCase().includes(nameNeedle)) continue;
      if (skuNeedle && record.sku !== skuNeedle) continue;
      if (categoryNeedle && record.category.toLowerCase() !== categoryNeedle) continue;
      matches.push(record);
    }

    // Stable, human-friendly ordering: by name, then by SKU.
    matches.sort((a, b) => {
      const byName = a.name.localeCompare(b.name);
      return byName !== 0 ? byName : a.sku.localeCompare(b.sku);
    });

    return matches.map(deserialize);
  }

  /** Test helper — clears all stored products. */
  clear(): void {
    this.store.clear();
  }

  /** Test helper — returns the current count of stored products. */
  count(): number {
    return this.store.size;
  }

  // ─── Seed data ────────────────────────────────────────────────────────────

  private seed(): void {
    for (const spec of SEED_PRODUCTS) {
      const product = Product.create(spec);
      this.store.set(product.id.value, serialize(product));
    }
  }
}

// ─── Internal serialization ───────────────────────────────────────────────────
// Keeps raw primitives in the store so there are no shared mutable objects.

interface SerializedProduct {
  id: string;
  sku: string;
  name: string;
  brand: string;
  /** Stored in minor units (cents) — same convention as Price VO. */
  priceCents: number;
  stock: number;
  category: string;
}

function serialize(product: Product): SerializedProduct {
  return {
    id: product.id.value,
    sku: product.sku.value,
    name: product.name.value,
    brand: product.brand.value,
    priceCents: product.price.cents,
    stock: product.stock.value,
    category: product.category.value,
  };
}

function deserialize(record: SerializedProduct): Product {
  const props: ProductProps = {
    id: new UniqueId(record.id),
    sku: new Sku(record.sku),
    name: new ProductName(record.name),
    brand: new Brand(record.brand),
    price: new Price(record.priceCents / 100),
    stock: new Stock(record.stock),
    category: new Category(record.category),
  };
  return Product.reconstitute(props);
}

// ─── Seed catalogue ───────────────────────────────────────────────────────────
// Stable UUIDs so the endpoint returns identical IDs across restarts —
// handy for demos, docs and integration tests.

const SEED_PRODUCTS: ReadonlyArray<{
  id: string;
  sku: string;
  name: string;
  brand: string;
  price: number;
  stock: number;
  category: string;
}> = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    sku: 'ELEC-HEADPH-001',
    name: 'Wireless Over-Ear Headphones',
    brand: 'Acme Audio',
    price: 149.99,
    stock: 24,
    category: 'Electronics',
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    sku: 'ELEC-KB-MECH-010',
    name: 'Mechanical Keyboard 75%',
    brand: 'KeyForge',
    price: 119.0,
    stock: 3,
    category: 'Electronics',
  },
  {
    id: '33333333-3333-4333-8333-333333333333',
    sku: 'HOME-MUG-CERA-002',
    name: 'Ceramic Coffee Mug 350ml',
    brand: 'HearthWare',
    price: 12.5,
    stock: 120,
    category: 'Home',
  },
  {
    id: '44444444-4444-4444-8444-444444444444',
    sku: 'HOME-LAMP-LED-004',
    name: 'LED Desk Lamp Adjustable',
    brand: 'HearthWare',
    price: 39.9,
    stock: 2,
    category: 'Home',
  },
  {
    id: '55555555-5555-4555-8555-555555555555',
    sku: 'BOOK-NOVEL-001',
    name: 'The Midnight Library',
    brand: 'Canongate',
    price: 15.75,
    stock: 40,
    category: 'Books',
  },
  {
    id: '66666666-6666-4666-8666-666666666666',
    sku: 'BOOK-TECH-007',
    name: 'Clean Architecture',
    brand: 'Pearson',
    price: 32.0,
    stock: 4,
    category: 'Books',
  },
  {
    id: '77777777-7777-4777-8777-777777777777',
    sku: 'FITN-YOGA-MAT-003',
    name: 'Yoga Mat 6mm Non-Slip',
    brand: 'ZenFlex',
    price: 28.0,
    stock: 18,
    category: 'Fitness',
  },
  {
    id: '88888888-8888-4888-8888-888888888888',
    sku: 'FITN-DUMBBELL-5KG',
    name: 'Adjustable Dumbbell 5kg',
    brand: 'IronCore',
    price: 49.99,
    stock: 0,
    category: 'Fitness',
  },
];
