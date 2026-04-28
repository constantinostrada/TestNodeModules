import { CreateProductUseCase } from '../CreateProductUseCase';
import { InMemoryProductRepository } from '@/infrastructure/repositories/InMemoryProductRepository';
import { UuidGenerator } from '@/infrastructure/id/UuidGenerator';
import { ConsoleLogger } from '@/infrastructure/logger/ConsoleLogger';
import { ValidationException } from '@/domain/exceptions/ValidationException';
import { ConflictException } from '@/domain/exceptions/ConflictException';

/**
 * Integration-style tests: real in-memory repository, real UUID generator.
 */
describe('CreateProductUseCase', () => {
  let repository: InMemoryProductRepository;
  let useCase: CreateProductUseCase;

  const validInput = {
    sku: 'WIDGET-001',
    name: 'Widget Deluxe',
    brand: 'Acme',
    price: 19.99,
    stock: 10,
    category: 'Gadgets',
  };

  beforeEach(() => {
    repository = new InMemoryProductRepository();
    useCase = new CreateProductUseCase(repository, new UuidGenerator(), new ConsoleLogger());
  });

  it('creates a product and returns a DTO with the expected fields', async () => {
    const dto = await useCase.execute(validInput);

    expect(dto.id).toBeDefined();
    expect(dto.sku).toBe('WIDGET-001');
    expect(dto.name).toBe('Widget Deluxe');
    expect(dto.brand).toBe('Acme');
    expect(dto.price).toBe(19.99);
    expect(dto.stock).toBe(10);
    expect(dto.category).toBe('Gadgets');
    expect(dto.createdAt).toBeDefined();
    expect(dto.updatedAt).toBeDefined();
  });

  it('persists the product in the repository', async () => {
    await useCase.execute(validInput);
    expect(repository.count()).toBe(1);
  });

  it('allows stock = 0 (out of stock)', async () => {
    const dto = await useCase.execute({ ...validInput, stock: 0 });
    expect(dto.stock).toBe(0);
  });

  it('throws ConflictException when the SKU already exists', async () => {
    await useCase.execute(validInput);
    await expect(useCase.execute({ ...validInput, name: 'Another' })).rejects.toThrow(
      ConflictException,
    );
  });

  it('throws ValidationException for a malformed SKU (lowercase)', async () => {
    await expect(useCase.execute({ ...validInput, sku: 'widget-001' })).rejects.toThrow(
      ValidationException,
    );
  });

  it('throws ValidationException for a SKU containing spaces', async () => {
    await expect(useCase.execute({ ...validInput, sku: 'WIDGET 001' })).rejects.toThrow(
      ValidationException,
    );
  });

  it('throws ValidationException when price is zero', async () => {
    await expect(useCase.execute({ ...validInput, price: 0 })).rejects.toThrow(
      ValidationException,
    );
  });

  it('throws ValidationException when price is negative', async () => {
    await expect(useCase.execute({ ...validInput, price: -5 })).rejects.toThrow(
      ValidationException,
    );
  });

  it('throws ValidationException when stock is negative', async () => {
    await expect(useCase.execute({ ...validInput, stock: -1 })).rejects.toThrow(
      ValidationException,
    );
  });

  it('throws ValidationException when stock is a non-integer', async () => {
    await expect(useCase.execute({ ...validInput, stock: 1.5 })).rejects.toThrow(
      ValidationException,
    );
  });

  it('throws ValidationException when a required field is missing', async () => {
    await expect(useCase.execute({ ...validInput, name: undefined })).rejects.toThrow(
      ValidationException,
    );
    await expect(useCase.execute({ ...validInput, brand: undefined })).rejects.toThrow(
      ValidationException,
    );
    await expect(useCase.execute({ ...validInput, category: undefined })).rejects.toThrow(
      ValidationException,
    );
  });

  it('throws ValidationException when types are wrong (defensive input)', async () => {
    await expect(useCase.execute({ ...validInput, price: '19.99' })).rejects.toThrow(
      ValidationException,
    );
    await expect(useCase.execute({ ...validInput, stock: '10' })).rejects.toThrow(
      ValidationException,
    );
  });

  it('does not persist the product when validation fails', async () => {
    await expect(useCase.execute({ ...validInput, price: -1 })).rejects.toThrow(
      ValidationException,
    );
    expect(repository.count()).toBe(0);
  });
});
