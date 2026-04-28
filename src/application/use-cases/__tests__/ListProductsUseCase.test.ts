import { ListProductsUseCase } from '../ListProductsUseCase';
import { InMemoryProductRepository } from '@/infrastructure/repositories/InMemoryProductRepository';
import { ConsoleLogger } from '@/infrastructure/logger/ConsoleLogger';

/**
 * Integration-style test: wires the real in-memory repository (with its
 * seed catalogue) to the use case.  No mocks — the repository IS the
 * test double.
 */
describe('ListProductsUseCase', () => {
  let repository: InMemoryProductRepository;
  let useCase: ListProductsUseCase;

  beforeEach(() => {
    repository = new InMemoryProductRepository(); // seeded by default
    useCase = new ListProductsUseCase(repository, new ConsoleLogger());
  });

  it('returns every seeded product when no filter is given', async () => {
    const result = await useCase.execute();

    expect(result.total).toBe(repository.count());
    expect(result.items).toHaveLength(result.total);
    expect(result.total).toBeGreaterThan(0);
  });

  it('exposes id, sku, name, brand, price, stock and category on each item', async () => {
    const { items } = await useCase.execute();
    const first = items[0];

    expect(first).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        sku: expect.any(String),
        name: expect.any(String),
        brand: expect.any(String),
        price: expect.any(Number),
        stock: expect.any(Number),
        category: expect.any(String),
      }),
    );
  });

  it('counts products with stock strictly less than 5 as critical', async () => {
    const { items, criticalStockCount } = await useCase.execute();

    const expected = items.filter((p) => p.stock < 5).length;
    expect(criticalStockCount).toBe(expected);
  });

  it('filters by name (case-insensitive substring match)', async () => {
    const { items } = await useCase.execute({ name: 'keyboard' });

    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(item.name.toLowerCase()).toContain('keyboard');
    }
  });

  it('filters by sku (exact, case-insensitive match)', async () => {
    const { items, total } = await useCase.execute({ sku: 'elec-kb-mech-010' });

    expect(total).toBe(1);
    expect(items[0]?.sku).toBe('ELEC-KB-MECH-010');
  });

  it('filters by category (case-insensitive)', async () => {
    const { items } = await useCase.execute({ category: 'books' });

    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(item.category.toLowerCase()).toBe('books');
    }
  });

  it('combines multiple filters with AND semantics', async () => {
    const { items } = await useCase.execute({ name: 'coffee', category: 'home' });

    for (const item of items) {
      expect(item.name.toLowerCase()).toContain('coffee');
      expect(item.category.toLowerCase()).toBe('home');
    }
  });

  it('returns an empty list (but well-formed counters) when nothing matches', async () => {
    const result = await useCase.execute({ sku: 'DOES-NOT-EXIST' });

    expect(result.items).toEqual([]);
    expect(result.total).toBe(0);
    expect(result.criticalStockCount).toBe(0);
  });

  it('treats empty-string filters as "no filter"', async () => {
    const unfiltered = await useCase.execute();
    const withBlanks = await useCase.execute({ name: '  ', sku: '', category: undefined });

    expect(withBlanks.total).toBe(unfiltered.total);
  });
});
