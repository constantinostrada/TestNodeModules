import { UniqueId } from '../value-objects/UniqueId';
import { Sku } from '../value-objects/Sku';
import { ProductName } from '../value-objects/ProductName';
import { Brand } from '../value-objects/Brand';
import { Price } from '../value-objects/Price';
import { Stock } from '../value-objects/Stock';
import { Category } from '../value-objects/Category';

/**
 * Entity — Product
 *
 * Aggregate root of the Inventory bounded context.
 * All mutations go through its methods so that invariants
 * (valid SKU, non-negative stock, valid price, etc.) are always enforced.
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
   * The caller is responsible for supplying a generated ID.
   */
  static create(props: {
    id: string;
    sku: string;
    name: string;
    brand: string;
    priceAmount: number;
    priceCurrency?: string;
    stock: number;
    category: string;
  }): Product {
    const now = new Date();
    return new Product({
      id: new UniqueId(props.id),
      sku: new Sku(props.sku),
      name: new ProductName(props.name),
      brand: new Brand(props.brand),
      price: new Price(props.priceAmount, props.priceCurrency),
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

  // ─── Mutations ────────────────────────────────────────────────────────────

  rename(newName: string): void {
    this._name = new ProductName(newName);
    this._updatedAt = new Date();
  }

  changeBrand(newBrand: string): void {
    this._brand = new Brand(newBrand);
    this._updatedAt = new Date();
  }

  repriceTo(amount: number, currency?: string): void {
    this._price = new Price(amount, currency ?? this._price.currency);
    this._updatedAt = new Date();
  }

  adjustStock(newQuantity: number): void {
    this._stock = new Stock(newQuantity);
    this._updatedAt = new Date();
  }

  recategorise(newCategory: string): void {
    this._category = new Category(newCategory);
    this._updatedAt = new Date();
  }
}
