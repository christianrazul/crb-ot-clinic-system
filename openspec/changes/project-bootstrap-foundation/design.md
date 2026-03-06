## Context

CRB OT Clinic needs a stable technical baseline before implementing operational modules (clients, sessions, payments, payroll, reports). The initial repository was effectively empty aside from AI workflow instructions, so this change establishes the core monorepo and governance infrastructure.

## Goals / Non-Goals

### Goals
- Provide a runnable monorepo with web, api, and shared packages.
- Standardize project scripts for build, lint, typecheck, and test at workspace root.
- Bootstrap OpenSpec artifacts for specification-first development.

### Non-Goals
- Implement full domain features (auth, scheduling, payments, payroll) in this change.
- Complete full Drizzle schema and migrations for all entities.
- Build production sync conflict UI.

## Decisions

### Decision: pnpm workspace monorepo
- Rationale: fast installs, workspace protocol linking, clear package boundaries.
- Alternative considered: npm workspaces.
- Why not chosen: weaker workspace ergonomics for this project's package count and shared contracts flow.

### Decision: React + Vite + Tailwind for web scaffold
- Rationale: fast startup and iterative frontend development with TS support.
- Alternative considered: heavier framework bootstrap.
- Why not chosen: early phase benefits from faster, simpler base.

### Decision: Hono + Drizzle scaffold on API
- Rationale: lightweight HTTP runtime and type-safe data layer aligned to target stack.
- Alternative considered: Express + custom structure.
- Why not chosen: less aligned with selected stack and desired API footprint.

### Decision: OpenSpec baseline seeded in same bootstrap change
- Rationale: enables requirements-first delivery immediately after scaffold commit.
- Alternative considered: defer OpenSpec seeding to later.
- Why not chosen: increases risk of early implementation drift.

## Risks / Trade-offs

- [Risk] Partial scaffolds can hide integration gaps between web/api/shared.
  - Mitigation: run root-level validation commands and ensure all workspace scripts execute.
- [Risk] OpenSpec workflow inconsistency if CLI is not globally installed.
  - Mitigation: document `pnpm dlx @fission-ai/openspec` as fallback execution path.
- [Risk] Placeholder API routes may be mistaken for production-ready endpoints.
  - Mitigation: keep explicit scaffold messaging in route responses and track implementation in follow-up changes.

## Migration Plan

1. Commit monorepo + app/package scaffolds.
2. Commit OpenSpec project config and baseline specs.
3. Keep starter change active for review or archive after team confirmation.

Rollback strategy:
- Revert to previous commit if scaffold structure fails validation.
- No data migration rollback needed because no production data is introduced in this change.

## Open Questions

- Should Playwright and Vitest test files be scaffolded immediately or deferred until first feature slice?
- Should Better Auth be wired in this change or handled in a dedicated auth-focused change?
