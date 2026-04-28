import { GetAllProductsUseCase } from '../GetAllProductsUseCase';
import { InMemoryProductRepository } from '@/infrastructure/repositories/InMemoryProductRepository';
import { ConsoleLogger } from '@/infrastructure/logger/ConsoleLogger';

describe('GetAllProductsUseCase', () => {
  const logger = new ConsoleLogger();

  it('returns the full seeded catalogue as DTOs', async () => {
    const repo = new InMemoryProductRepository();
    const useCase = new GetAllProductsUseCase(repo, logger);

    const result = await useCase.execute();

    expect(result.length).toBe(repo.count());
    expect(result.length).toBeGreaterThan(0);
    for (const dto of result) {
      // DTOs must only contain primitives — spot-check the shape
      expect(typeof dto.id).toBe('string');
      expect(typeof dto.sku).toBe('string');
      expect(typeof dto.priceAmount).toBe('number');
      expect(typeof dto.stock).toBe('number');
      expect(['out', 'critical', 'ok']).toContain(dto.stockStatus);
    }
  });

  it('pre-computes stockStatus from the domain thresholds', async () => {
    const repo = new InMemoryProductRepository();
    const useCase = new GetAllProductsUseCase(repo, logger);

    const result = await useCase.execute();

    for (const dto of result) {
      if (dto.stock === 0) {
        expect(dto.stockStatus).toBe('out');
      } else if (dto.stock < 5) {
        expect(dto.stockStatus).toBe('critical');
      } else {
        expect(dto.stockStatus).toBe('ok');
      }
    }
  });

  it('returns an empty list when the repository is empty', async () => {
    const repo = new InMemoryProductRepository({ seed: false });
    const useCase = new GetAllProductsUseCase(repo, logger);

    const result = await useCase.execute();
    expect(result).toEqual([]);
  });
});
