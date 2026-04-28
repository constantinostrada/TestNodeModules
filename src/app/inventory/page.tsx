import type { ReactNode } from 'react';
import { container } from '@/infrastructure/container';
import type { ProductDto } from '@/application/dtos/ProductDto';
import { PRODUCT_CATEGORIES } from '@/domain/value-objects/Category';
import { Stock } from '@/domain/value-objects/Stock';
import { InventoryTable } from './InventoryTable';
import styles from './inventory.module.css';

/**
 * Inventory Page — /inventory
 *
 * Server Component. Fetches the product list through the DI container
 * (no internal HTTP round-trip) and hands primitive DTOs to the client
 * component that owns the interactive TanStack Table.
 */

export const metadata = {
  title: 'Inventory · testchachenodev1',
  description: 'Browse, search and filter the product catalogue.',
};

async function getProducts(): Promise<ProductDto[]> {
  return container.getAllProducts.execute();
}

export default async function InventoryPage(): Promise<ReactNode> {
  const products = await getProducts();

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Catalogue</p>
        <h1 className={styles.title}>Inventory</h1>
        <p className={styles.subtitle}>
          Search by name or SKU, filter by category, and spot critical stock
          at a glance.
        </p>
      </header>

      <InventoryTable
        products={products}
        categories={[...PRODUCT_CATEGORIES]}
        criticalThreshold={Stock.CRITICAL_THRESHOLD}
      />
    </main>
  );
}
