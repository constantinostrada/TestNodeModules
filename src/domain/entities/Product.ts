import { Brand } from '../value-objects/Brand';
import { Category } from '../value-objects/Category';
import { Price } from '../value-objects/Price';
import { ProductName } from '../value-objects/ProductName';
import { Sku } from '../value-objects/Sku';
import { Stock } from '../value-objects/Stock';
import { UniqueId } from '../value-objects/UniqueId';

/**
 * Entity — Product
 *
 * Aggregate root for inventory items.  All mutations go through its
 * methods so that invariants (valid SKU, non-negative stock, …) are
 * always enforced at the domain boundary.
 *
 * The entity owns its value objects; no raw primitives leak out after
 * construction.
 */
export interface ProductProps {
  id: UniqueId;
  sku: Sku;
  name: ProductName;
  brand: Brand;
  price: Price;
  stock: Stock;
  category: Category;
}

export class Product {
  private readonly _id: UniqueId;
  private readonly _sku: Sku;
  private _name: ProductName;
  private _brand: Brand;
  private _price: Price;
  private _stock: Stock;
  private _category: Category;

  private constructor(props: ProductProps) {
    this._id = props.id;
    this._sku = props.sku;
    this._name = props.name;
    this._brand = props.brand;
    this._price = props.price;
    this._stock = props.stock;
    this._category = props.category;
  }

  // ─── Factory ──────────────────────────────────────────────────────────────

  /**
   * Creates a new Product aggregate (not yet persisted).
   * The caller is responsible for supplying a generated ID.
   */
  static create(props: {
    id: string;
    sku: string;
    name: string;
    brand: string;
    price: number;
    stock: number;
    category: string;
  }): Product {
    return new Product({
      id: new UniqueId(props.id),
      sku: new Sku(props.sku),
      name: new ProductName(props.name),
      brand: new Brand(props.brand),
      price: new Price(props.price),
      stock: new Stock(props.stock),
      category: new Category(props.category),
    });
  }

  /**
   * Reconstitutes a Product from persistence without re-running any
   * creation-time side-effects.
   */
  static reconstitute(props: ProductProps): Product {
    return new Product(props);
  }

  // ─── Getters ──────────────────────────────────────────────────────────────

  get id(): UniqueId {
    return this._id;
  }

  get sku(): Sku {
    return this._sku;
  }

  get name(): ProductName {
    return this._name;
  }

  get brand(): Brand {
    return this._brand;
  }

  get price(): Price {
    return this._price;
  }

  get stock(): Stock {
    return this._stock;
  }

  get category(): Category {
    return this._category;
  }

  // ─── Business Rules ───────────────────────────────────────────────────────

  /**
   * True when the on-hand stock is below the domain-defined critical
   * threshold (see Stock.CRITICAL_THRESHOLD).
   */
  hasCriticalStock(): boolean {
    return this._stock.isCritical();
  }
}
