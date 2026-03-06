## Why

The repository needs a runnable, production-oriented project foundation before feature modules can be built safely and incrementally. Establishing the monorepo scaffold and OpenSpec governance now prevents drift in architecture, tooling, and delivery workflow.

## What Changes

- Initialize a pnpm monorepo with `apps/web`, `apps/api`, and `packages/shared`.
- Scaffold the web app with React + Vite + Tailwind base and shadcn-compatible aliases.
- Scaffold the API app with Hono runtime, Drizzle starter schema, and auth-ready route structure.
- Add a shared contracts package for enums, types, and Zod validation reused across web/api.
- Bootstrap OpenSpec structure with project config, baseline source specs, and this starter change.

## Capabilities

### New Capabilities
- `platform-bootstrap`: Establishes the runnable workspace foundation, package boundaries, and core scripts.
- `opsx-governance`: Establishes OpenSpec config and baseline artifacts for spec-driven implementation.

### Modified Capabilities
- None.

## Impact

- Affected code: root workspace config, web frontend scaffold, api backend scaffold, shared package exports.
- Tooling impact: pnpm workspace dependency graph, Tailwind + Vite plugin integration, Drizzle starter config.
- Process impact: OpenSpec lifecycle is now available in-repo with baseline specifications.
