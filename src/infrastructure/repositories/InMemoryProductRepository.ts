import { Product, type ProductProps } from '@/domain/entities/Product';
import type { IProductRepository } from '@/domain/repositories/IProductRepository';
import { UniqueId } from '@/domain/value-objects/UniqueId';
import { Sku } from '@/domain/value-objects/Sku';
import { ProductName } from '@/domain/value-objects/ProductName';
import { Brand } from '@/domain/value-objects/Brand';
import { Price } from '@/domain/value-objects/Price';
import { Stock } from '@/domain/value-objects/Stock';
import { Category } from '@/domain/value-objects/Category';

/**
 * Infrastructure — InMemoryProductRepository
 *
 * A volatile, in-memory implementation of IProductRepository used for
 * development and tests. Replace with a DB-backed implementation in
 * production — the interface guarantees drop-in substitution.
 *
 * Ships with a deterministic seed so the inventory screen has meaningful
 * data out of the box (different stock levels exercise all badge states).
 */
export class InMemoryProductRepository implements IProductRepository {
  private readonly store = new Map<string, SerializedProduct>();

  constructor({ seed = true }: { seed?: boolean } = {}) {
    if (seed) {
      this.seedDemoData();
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

  async findAll(): Promise<Product[]> {
    return Array.from(this.store.values()).map(deserialize);
  }

  /** Test helper — clears all stored products. */
  clear(): void {
    this.store.clear();
  }

  /** Test helper — returns the current count of stored products. */
  count(): number {
    return this.store.size;
  }

  // ─── Seed data ──────────────────────────────────────────────────────────
  // Deterministic UUIDs (v4-shaped) + mixed stock levels so the UI shows
  // "ok", "critical" (1–4), and "out" (0) badge states straight away.

  private seedDemoData(): void {
    const seed: Array<Parameters<typeof Product.create>[0]> = [
      {
        id: '11111111-1111-4111-8111-000000000001',
        sku: 'ELEC-HP-001',
        name: 'Wireless Over-Ear Headphones',
        brand: 'Sonoria',
        priceAmount: 129.99,
        stock: 42,
        category: 'Electronics',
      },
      {
        id: '11111111-1111-4111-8111-000000000002',
        sku: 'ELEC-KB-014',
        name: 'Mechanical Keyboard 75%',
        brand: 'Keychron',
        priceAmount: 169.0,
        stock: 3,
        category: 'Electronics',
      },
      {
        id: '11111111-1111-4111-8111-000000000003',
        sku: 'ELEC-MS-007',
        name: 'Ergonomic Wireless Mouse',
        brand: 'Logitech',
        priceAmount: 59.95,
        stock: 0,
        category: 'Electronics',
      },
      {
        id: '11111111-1111-4111-8111-000000000004',
        sku: 'CLO-TS-100',
        name: 'Classic Cotton T-Shirt',
        brand: 'Uniqora',
        priceAmount: 19.9,
        stock: 128,
        category: 'Clothing',
      },
      {
        id: '11111111-1111-4111-8111-000000000005',
        sku: 'CLO-JK-220',
        name: 'Waterproof Hiking Jacket',
        brand: 'TrailForge',
        priceAmount: 189.5,
        stock: 4,
        category: 'Clothing',
      },
      {
        id: '11111111-1111-4111-8111-000000000006',
        sku: 'HME-LP-030',
        name: 'Scandinavian Floor Lamp',
        brand: 'Nordlys',
        priceAmount: 89.0,
        stock: 12,
        category: 'Home',
      },
      {
        id: '11111111-1111-4111-8111-000000000007',
        sku: 'HME-CU-045',
        name: 'Linen Throw Cushion',
        brand: 'Hemma',
        priceAmount: 24.0,
        stock: 1,
        category: 'Home',
      },
      {
        id: '11111111-1111-4111-8111-000000000008',
        sku: 'KIT-PN-001',
        name: 'Cast Iron Skillet 10"',
        brand: 'Ironworks',
        priceAmount: 45.0,
        stock: 23,
        category: 'Kitchen',
      },
      {
        id: '11111111-1111-4111-8111-000000000009',
        sku: 'KIT-KN-007',
        name: 'Chef Knife 8" Damascus',
        brand: 'Hokuto',
        priceAmount: 219.0,
        stock: 2,
        category: 'Kitchen',
      },
      {
        id: '11111111-1111-4111-8111-000000000010',
        sku: 'SPT-YM-011',
        name: 'Premium Yoga Mat 6mm',
        brand: 'Asana',
        priceAmount: 55.0,
        stock: 17,
        category: 'Sports',
      },
      {
        id: '11111111-1111-4111-8111-000000000011',
        sku: 'SPT-DB-050',
        name: 'Adjustable Dumbbell 24kg',
        brand: 'IronPeak',
        priceAmount: 299.0,
        stock: 0,
        category: 'Sports',
      },
      {
        id: '11111111-1111-4111-8111-000000000012',
        sku: 'BKS-NV-100',
        name: 'The Midnight Library',
        brand: 'Canongate',
        priceAmount: 14.99,
        stock: 61,
        category: 'Books',
      },
      {
        id: '11111111-1111-4111-8111-000000000013',
        sku: 'BKS-TC-210',
        name: 'Clean Architecture (Book)',
        brand: 'Pearson',
        priceAmount: 32.5,
        stock: 7,
        category: 'Books',
      },
      {
        id: '11111111-1111-4111-8111-000000000014',
        sku: 'TOY-BL-301',
        name: 'Classic Building Blocks 250 pcs',
        brand: 'Brikly',
        priceAmount: 39.99,
        stock: 34,
        category: 'Toys',
      },
      {
        id: '11111111-1111-4111-8111-000000000015',
        sku: 'BTY-SP-008',
        name: 'Hydrating Face Serum 30ml',
        brand: 'Aurelia',
        priceAmount: 48.0,
        stock: 3,
        category: 'Beauty',
      },
      {
        id: '11111111-1111-4111-8111-000000000016',
        sku: 'FDO-CF-021',
        name: 'Single-Origin Coffee Beans 500g',
        brand: 'Roastworks',
        priceAmount: 18.5,
        stock: 0,
        category: 'Food',
      },
      {
        id: '11111111-1111-4111-8111-000000000017',
        sku: 'OTH-MS-999',
        name: 'Assorted Stationery Kit',
        brand: 'Papermill',
        priceAmount: 12.0,
        stock: 9,
        category: 'Other',
      },
    ];

    for (const spec of seed) {
      const product = Product.create(spec);
      this.store.set(product.id.value, serialize(product));
    }
  }
}

// ─── Internal serialization ───────────────────────────────────────────────────

interface SerializedProduct {
  id: string;
  sku: string;
  name: string;
  brand: string;
  priceCents: number;
  priceCurrency: string;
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
    priceCents: product.price.cents,
    priceCurrency: product.price.currency,
    stock: product.stock.quantity,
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
    price: new Price(record.priceCents / 100, record.priceCurrency),
    stock: new Stock(record.stock),
    category: new Category(record.category),
    createdAt: new Date(record.createdAt),
    updatedAt: new Date(record.updatedAt),
  };
  return Product.reconstitute(props);
}
