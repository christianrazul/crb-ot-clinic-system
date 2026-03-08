## Context

The web app currently renders a static bootstrap screen and the API auth routes return scaffold responses. Shared role contracts and the database schema still use `admin`, while the intended operational roles for this change are `owner`, `secretary`, and `therapist`.

This change touches the web, API, and shared package, so it needs an explicit design for role vocabulary, session shape, and frontend bootstrapping. Although the product is offline-first overall, initial authentication cannot be trusted without server validation, so login behavior must remain online-first for now.

Deployment assumption: the web app runs separately from the API and calls it through `WEB_ORIGIN`-allowed CORS with credentialed requests. The API must have a stable session secret in its runtime environment before the web login flow can function consistently across deploys.

## Goals / Non-Goals

**Goals:**
- Provide a working login page for owner, secretary, and therapist users.
- Replace `admin` with `owner` in shared contracts and auth-facing backend logic.
- Establish a minimal authenticated session flow for login, session lookup, and logout.
- Render role-aware post-login content in the existing web shell without introducing a larger routing rewrite.

**Non-Goals:**
- Full Better Auth integration, password reset, MFA, or invite flows.
- A complete protected-route system for every future module.
- Offline login or queued authentication retries while disconnected.

## Decisions

### Use cookie-backed session endpoints on the existing auth routes
The API will implement `POST /api/auth/login`, `GET /api/auth/me`, and `POST /api/auth/logout` using an HTTP-only session cookie and HMAC-signed payload rather than introducing a new auth framework.

Why this approach:
- The project already exposes auth route scaffolds in Hono.
- It keeps the change small and focused on the first real login experience.
- It avoids coupling this change to a broader Better Auth rollout that has not been designed yet.

Alternatives considered:
- Integrate Better Auth now: stronger long-term platform direction, but too large for the current scope and would force additional schema and framework decisions.
- Store auth state only in the client: faster to wire, but it would not establish a trustworthy session boundary.

### Standardize the role contract to owner, secretary, and therapist
The shared package, database-facing role handling, and auth responses will use `owner`, `secretary`, and `therapist`. `owner` is the superadmin-equivalent role with full access.

Why this approach:
- The role contract must match the product vocabulary used by clinic staff.
- Mapping `owner` to `admin` only in the UI would create drift between specs, API behavior, and data validation.

Alternatives considered:
- Keep `admin` in the backend and alias it in the frontend: lower immediate change cost, but it leaks an outdated role name into APIs and specs.

### Bootstrap session state in the existing App component
The web app will request the current session on load and then render either the login page or a simple role-aware workspace shell. This keeps the existing single-entry app structure and avoids a routing dependency for one screen.

Why this approach:
- The current frontend has no router or auth context infrastructure.
- A session bootstrap in `App.tsx` is enough to deliver a login experience and a meaningful authenticated state.

Alternatives considered:
- Add a router and protected routes now: useful later, but unnecessary for the first authenticated screen.

### Keep authentication online-only in an offline-first app
Login and session validation will require API availability. If the API is unreachable, the login page will show an error state rather than caching credentials locally. No auth sync conflict handling is introduced in this change.

Why this approach:
- Credential validation must remain server-trusted.
- The repository does not yet have a secure offline identity model.

Alternatives considered:
- Persist an offline auth token snapshot locally: improves resilience, but introduces stale-session and device-security risks that need a larger design.

## Risks / Trade-offs

- Existing seeded users may still use `admin` in the database -> Mitigation: update the role enum and treat role migration as part of the change; document the expected owner role in the final summary.
- Session secret misconfiguration could invalidate all logins -> Mitigation: require a dedicated environment variable and fail closed when it is missing.
- The authenticated shell will still be a lightweight placeholder, not a full module router -> Mitigation: keep the UI focused on login, role status, and immediate next actions until later module work lands.
- Offline users cannot authenticate -> Mitigation: present a clear connectivity error and avoid pretending login succeeded without server verification.

## Migration Plan

1. Update shared role contracts from `admin` to `owner`.
2. Update API auth and role handling to emit and validate the new role vocabulary.
3. Add session secret configuration to the API environment.
4. Deploy the API before the web app so session endpoints are available when the login screen ships.
5. If rollback is needed, revert the web login shell and API auth/session changes together to keep role handling consistent.

## Open Questions

- Sample owner, secretary, and therapist seed accounts are included for local verification, but long-term user provisioning remains follow-up work.
- A broader protected-route and permissions matrix should be handled in follow-up work after the initial login flow is stable.