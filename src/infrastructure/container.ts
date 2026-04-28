/**
 * Infrastructure — Dependency Injection Container
 *
 * This file wires concrete infrastructure implementations to the
 * application-layer use cases.  It is the ONLY place that knows
 * about both layers simultaneously — which is why it lives in
 * infrastructure (the outermost layer allowed to import everything
 * except interfaces/).
 *
 * In a larger application, replace this manual wiring with a DI
 * framework (tsyringe, inversify, awilix, etc.).
 *
 * Usage:
 *   import { container } from '@/infrastructure/container';
 *   const result = await container.createUser.execute({ name: '...', email: '...' });
 */

import { InMemoryUserRepository } from './repositories/InMemoryUserRepository';
import { InMemoryProductRepository } from './repositories/InMemoryProductRepository';
import { UuidGenerator } from './id/UuidGenerator';
import { ConsoleLogger } from './logger/ConsoleLogger';

import { CreateUserUseCase } from '@/application/use-cases/CreateUserUseCase';
import { GetUserByIdUseCase } from '@/application/use-cases/GetUserByIdUseCase';
import { GetAllUsersUseCase } from '@/application/use-cases/GetAllUsersUseCase';
import { UpdateUserUseCase } from '@/application/use-cases/UpdateUserUseCase';
import { DeleteUserUseCase } from '@/application/use-cases/DeleteUserUseCase';
import { CreateProductUseCase } from '@/application/use-cases/CreateProductUseCase';

// ─── Singletons ──────────────────────────────────────────────────────────────
// Shared instances — swap in-memory repos for real DB repos here.

const userRepository = new InMemoryUserRepository();
const productRepository = new InMemoryProductRepository();
const idGenerator = new UuidGenerator();
const logger = new ConsoleLogger();

// ─── Use Case Instances ───────────────────────────────────────────────────────

export const container = {
  createUser: new CreateUserUseCase(userRepository, idGenerator, logger),
  getUserById: new GetUserByIdUseCase(userRepository, logger),
  getAllUsers: new GetAllUsersUseCase(userRepository, logger),
  updateUser: new UpdateUserUseCase(userRepository, logger),
  deleteUser: new DeleteUserUseCase(userRepository, logger),
  createProduct: new CreateProductUseCase(productRepository, idGenerator, logger),
} as const;

export type Container = typeof container;
