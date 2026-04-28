import { Product } from '../Product';
import { ValidationException } from '../../exceptions/ValidationException';

const validId = '550e8400-e29b-41d4-a716-446655440000';

const baseProps = {
  id: validId,
  sku: 'ABC-123',
  name: 'Test Product',
  brand: 'Acme',
  priceAmount: 19.99,
  stock: 10,
  category: 'Electronics',
};

describe('Product entity', () => {
  describe('Product.create()', () => {
    it('creates a product with valid props', () => {
      const p = Product.create(baseProps);
      expect(p.id.value).toBe(validId);
      expect(p.sku.value).toBe('ABC-123');
      expect(p.name.value).toBe('Test Product');
      expect(p.brand.value).toBe('Acme');
      expect(p.price.amount).toBe(19.99);
      expect(p.price.currency).toBe('USD');
      expect(p.stock.quantity).toBe(10);
      expect(p.category.value).toBe('Electronics');
    });

    it('normalises SKU to uppercase', () => {
      const p = Product.create({ ...baseProps, sku: 'abc-123' });
      expect(p.sku.value).toBe('ABC-123');
    });

    it('throws for invalid SKU characters', () => {
      expect(() => Product.create({ ...baseProps, sku: 'abc_123' })).toThrow(
        ValidationException,
      );
    });

    it('throws for a negative price', () => {
      expect(() =>
        Product.create({ ...baseProps, priceAmount: -1 }),
      ).toThrow(ValidationException);
    });

    it('throws for >2 decimal places in price', () => {
      expect(() =>
        Product.create({ ...baseProps, priceAmount: 1.234 }),
      ).toThrow(ValidationException);
    });

    it('throws for a negative stock', () => {
      expect(() => Product.create({ ...baseProps, stock: -1 })).toThrow(
        ValidationException,
      );
    });

    it('throws for a non-integer stock', () => {
      expect(() => Product.create({ ...baseProps, stock: 1.5 })).toThrow(
        ValidationException,
      );
    });

    it('throws for an unknown category', () => {
      expect(() =>
        Product.create({ ...baseProps, category: 'Vehicles' }),
      ).toThrow(ValidationException);
    });
  });

  describe('stock thresholds', () => {
    it('reports out-of-stock when quantity === 0', () => {
      const p = Product.create({ ...baseProps, stock: 0 });
      expect(p.stock.isOutOfStock()).toBe(true);
      expect(p.stock.isCritical()).toBe(false);
      expect(p.stock.needsAttention()).toBe(true);
    });

    it('reports critical when 0 < quantity < CRITICAL_THRESHOLD', () => {
      const p = Product.create({ ...baseProps, stock: 4 });
      expect(p.stock.isOutOfStock()).toBe(false);
      expect(p.stock.isCritical()).toBe(true);
      expect(p.stock.needsAttention()).toBe(true);
    });

    it('reports ok when quantity >= CRITICAL_THRESHOLD', () => {
      const p = Product.create({ ...baseProps, stock: 5 });
      expect(p.stock.isOutOfStock()).toBe(false);
      expect(p.stock.isCritical()).toBe(false);
      expect(p.stock.needsAttention()).toBe(false);
    });
  });

  describe('mutations', () => {
    it('adjustStock updates quantity and bumps updatedAt', () => {
      const p = Product.create(baseProps);
      const before = p.updatedAt;
      p.adjustStock(3);
      expect(p.stock.quantity).toBe(3);
      expect(p.updatedAt.getTime()).toBeGreaterThanOrEqual(before.getTime());
    });

    it('repriceTo validates the new price', () => {
      const p = Product.create(baseProps);
      expect(() => p.repriceTo(-5)).toThrow(ValidationException);
    });
  });
});
