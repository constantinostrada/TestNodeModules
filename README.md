# testchachenodev1

A production-ready **Next.js 14** + **TypeScript** application scaffolded with a strict **Clean Architecture** structure.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Clean Architecture Layers](#clean-architecture-layers)
- [API Reference](#api-reference)
- [Testing](#testing)
- [Linting & Formatting](#linting--formatting)
- [Environment Variables](#environment-variables)
- [Architecture Rules](#architecture-rules)

---

## Overview

This project demonstrates how to wire **Next.js App Router** with a proper separation of concerns following Clean Architecture principles. Business rules live in the `domain/` layer, use-case orchestration lives in `application/`, infrastructure concerns (DB, logging, etc.) live in `infrastructure/`, and all HTTP/entry-point adapters live in `interfaces/`.

The domain is modelled around a **User** aggregate as a concrete, runnable example that exercises every layer.

---

## Tech Stack

| Concern          | Technology                      |
|------------------|---------------------------------|
| Framework        | Next.js 14 (App Router)         |
| Language         | TypeScript 5 (strict mode)      |
| Testing          | Jest + ts-jest                  |
| Linting          | ESLint + @typescript-eslint     |
| Formatting       | Prettier                        |
| ID Generation    | Node.js `crypto.randomUUID()`   |
| Persistence      | In-memory (swap for real DB)    |

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy the example env file
cp .env.example .env.local

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
testchachenodev1/
├── src/
│   ├── app/                          # Next.js App Router pages & API routes
│   │   ├── api/
│   │   │   └── users/
│   │   │       ├── route.ts          # GET /api/users, POST /api/users
│   │   │       └── [id]/route.ts     # GET/PATCH/DELETE /api/users/:id
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── page.module.css
│   │   └── globals.css
│   │
│   ├── domain/                       # ← Core business rules (no deps)
│   │   ├── entities/
│   │   │   └── User.ts
│   │   ├── value-objects/
│   │   │   ├── UniqueId.ts
│   │   │   ├── Email.ts
│   │   │   └── UserName.ts
│   │   ├── repositories/
│   │   │   └── IUserRepository.ts
│   │   ├── services/
│   │   │   └── UserUniquenessService.ts
│   │   └── exceptions/
│   │       ├── DomainException.ts
│   │       ├── ValidationException.ts
│   │       └── NotFoundException.ts
│   │
│   ├── application/                  # ← Orchestration (depends on domain only)
│   │   ├── use-cases/
│   │   │   ├── CreateUserUseCase.ts
│   │   │   ├── GetUserByIdUseCase.ts
│   │   │   ├── GetAllUsersUseCase.ts
│   │   │   ├── UpdateUserUseCase.ts
│   │   │   └── DeleteUserUseCase.ts
│   │   ├── dtos/
│   │   │   └── UserDto.ts
│   │   ├── mappers/
│   │   │   └── UserMapper.ts
│   │   └── ports/
│   │       ├── IIdGenerator.ts
│   │       └── ILogger.ts
│   │
│   ├── infrastructure/               # ← I/O implementations (DB, logger, etc.)
│   │   ├── repositories/
│   │   │   └── InMemoryUserRepository.ts
│   │   ├── id/
│   │   │   └── UuidGenerator.ts
│   │   ├── logger/
│   │   │   └── ConsoleLogger.ts
│   │   └── container.ts             # ← Dependency injection wiring
│   │
│   └── interfaces/                  # ← HTTP helpers & adapters
│       └── http/
│           └── helpers/
│               └── apiResponse.ts
│
├── next.config.ts
├── tsconfig.json
├── jest.config.ts
├── .eslintrc.json
├── .prettierrc
├── .env.example
└── package.json
```

---

## Clean Architecture Layers

Clean Architecture enforces a strict **dependency rule**: dependencies can only point **inward**. Outer layers know about inner layers, but inner layers know nothing about outer ones.

```
 ┌─────────────────────────────────────────────────────┐
 │  interfaces/       (HTTP handlers, CLI, adapters)   │
 │  ┌───────────────────────────────────────────────┐  │
 │  │  application/  (Use Cases, DTOs, Mappers)     │  │
 │  │  ┌─────────────────────────────────────────┐  │  │
 │  │  │  domain/    (Entities, Value Objects,   │  │  │
 │  │  │              Repository Interfaces)     │  │  │
 │  │  └─────────────────────────────────────────┘  │  │
 │  └───────────────────────────────────────────────┘  │
 │                                                     │
 │  infrastructure/   (implements domain interfaces)   │
 └─────────────────────────────────────────────────────┘
```

### `src/domain/`
The **heart** of the application. Contains all business rules.

- **Entities** — objects with identity and lifecycle (e.g. `User`). They protect their own invariants.
- **Value Objects** — immutable, equality-by-value (e.g. `Email`, `UniqueId`, `UserName`).
- **Repository Interfaces** — describe *what* persistence should do, not *how*.
- **Domain Services** — cross-entity rules that can't live on a single entity.
- **Exceptions** — domain-meaningful error types.

> ⚠️ **Zero third-party imports allowed here.**

### `src/application/`
Orchestrates domain objects to fulfil use cases. Knows *what* to do, never *how*.

- **Use Cases** — one class per use case with a single `execute(dto)` method.
- **DTOs** — plain data contracts between layers (no domain types crossing boundaries).
- **Mappers** — convert domain entities ↔ DTOs.
- **Port Interfaces** — abstractions for infrastructure needs (e.g. `ILogger`, `IIdGenerator`).

> ⚠️ **No infrastructure imports. No ORM. No HTTP.**

### `src/infrastructure/`
Implements the interfaces defined in `domain/` and `application/`. All I/O lives here.

- Repository implementations (`InMemoryUserRepository`)
- External service adapters (swap for Prisma, Drizzle, etc.)
- `container.ts` — the **only** place that wires everything together (manual DI).

> ⚠️ **No business logic. Always implement an interface.**

### `src/interfaces/`
Entry points into the application. Translates external input into use case calls.

- Route handlers (Next.js App Router)
- Response serialisation helpers
- Input validation (shape only, not business rules)

> ⚠️ **Thin controllers only. No business logic. No direct DB calls.**

---

## API Reference

All endpoints return `{ success: true, data: ... }` on success and `{ success: false, error: { code, message } }` on failure.

| Method   | Endpoint           | Description       | Body                              |
|----------|--------------------|-------------------|-----------------------------------|
| `GET`    | `/api/users`       | List all users    | —                                 |
| `POST`   | `/api/users`       | Create a user     | `{ "name": "...", "email": "..." }`|
| `GET`    | `/api/users/:id`   | Get user by ID    | —                                 |
| `PATCH`  | `/api/users/:id`   | Update a user     | `{ "name"?: "...", "email"?: "..." }`|
| `DELETE` | `/api/users/:id`   | Delete a user     | —                                 |

**Example:**

```bash
# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice Smith", "email": "alice@example.com"}'

# List users
curl http://localhost:3000/api/users
```

---

## Testing

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# With coverage report
npm run test:coverage
```

Tests are co-located with the source files under `__tests__/` directories.  
The test suite covers:

- Domain value objects (unit)
- Domain entities (unit)
- Use cases (integration with in-memory repository)
- Repository implementation (integration)

---

## Linting & Formatting

```bash
# Lint
npm run lint

# Auto-fix lint issues
npm run lint:fix

# Check formatting
npm run format:check

# Auto-format
npm run format

# TypeScript type-check (no emit)
npm run type-check
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

| Variable               | Description                        | Default                      |
|------------------------|------------------------------------|------------------------------|
| `NODE_ENV`             | Runtime environment                | `development`                |
| `NEXT_PUBLIC_APP_URL`  | Public base URL of the app         | `http://localhost:3000`      |
| `DATABASE_URL`         | DB connection string (when added)  | —                            |

> **Never commit `.env.local`** — it is listed in `.gitignore`.

---

## Architecture Rules

The full rules are documented in:

- [`CLAUDE.md`](./CLAUDE.md) — global contract
- [`architecture.json`](./architecture.json) — machine-readable layer rules
- [`src/domain/CLAUDE.md`](./src/domain/CLAUDE.md)
- [`src/application/CLAUDE.md`](./src/application/CLAUDE.md)
- [`src/infrastructure/CLAUDE.md`](./src/infrastructure/CLAUDE.md)
- [`src/interfaces/CLAUDE.md`](./src/interfaces/CLAUDE.md)
