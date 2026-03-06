## ADDED Requirements

### Requirement: Monorepo workspace foundation
The project SHALL provide a pnpm workspace with clear package boundaries for web, api, and shared modules.

#### Scenario: Workspace install from repository root
- **WHEN** a developer runs `pnpm install` at repository root
- **THEN** dependencies for all workspace packages SHALL install without manual per-package bootstrapping

### Requirement: Runnable frontend scaffold
The project SHALL include a React + Vite frontend starter configured with TypeScript and Tailwind styling.

#### Scenario: Start frontend development server
- **WHEN** a developer runs `pnpm dev:web`
- **THEN** the web app SHALL start successfully with the scaffolded starter interface

### Requirement: Runnable backend scaffold
The project SHALL include a Hono backend starter configured with TypeScript and route module organization.

#### Scenario: Start backend development server
- **WHEN** a developer runs `pnpm dev:api`
- **THEN** the API server SHALL start and expose a health endpoint

### Requirement: Shared contract package
The project SHALL provide a shared package for domain constants, TypeScript types, and Zod validators.

#### Scenario: API consumes shared validation
- **WHEN** an API route validates client payloads
- **THEN** it SHALL import validation schemas from `@crb/shared`
