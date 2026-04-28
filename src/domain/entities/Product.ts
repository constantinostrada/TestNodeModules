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
 * The Product is an aggregate root for the catalogue bounded context.
 * All invariants (valid SKU format, positive price, non-negative stock,
 * non-empty name/brand/category) are enforced by the value objects it owns,
 * so it is impossible to construct a Product in an invalid state.
 *
 * No raw primitives leak out after construction — callers receive value
 * objects and must call `.value` explicitly when mapping to a DTO.
 */
export interface ProductProps {
  id: UniqueId;
  sku: Sku;
  name: ProductName;
  brand: Brand;
  price: Price;
  stock: Stock;
  category: Category;
  createdAt: Date;
  updatedAt: Date;
}

export class Product {
  private readonly _id: UniqueId;
  private readonly _sku: Sku;
  private _name: ProductName;
  private _brand: Brand;
  private _price: Price;
  private _stock: Stock;
  private _category: Category;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  private constructor(props: ProductProps) {
    this._id = props.id;
    this._sku = props.sku;
    this._name = props.name;
    this._brand = props.brand;
    this._price = props.price;
    this._stock = props.stock;
    this._category = props.category;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  // ─── Factory ──────────────────────────────────────────────────────────────

  /**
   * Creates a new Product aggregate (not yet persisted).
   * Raw input is validated through each value object; any violation
   * throws a ValidationException from the relevant field.
   */
  static create(props: {
    id: string;
    sku: unknown;
    name: unknown;
    brand: unknown;
    price: unknown;
    stock: unknown;
    category: unknown;
  }): Product {
    const now = new Date();
    return new Product({
      id: new UniqueId(props.id),
      sku: new Sku(props.sku),
      name: new ProductName(props.name),
      brand: new Brand(props.brand),
      price: new Price(props.price),
      stock: new Stock(props.stock),
      category: new Category(props.category),
      createdAt: now,
      updatedAt: now,
    });
  }

  /**
   * Reconstitutes a Product from persistence. Does NOT generate new timestamps.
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

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }
}
