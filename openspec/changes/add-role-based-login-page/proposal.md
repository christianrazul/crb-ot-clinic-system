## Why

The application has backend auth scaffolding and role definitions, but it does not yet provide a usable login experience for clinic staff. A dedicated login page is needed now so owner, secretary, and therapist users can enter the system through a role-aware entry point that matches upcoming protected workflows.

## What Changes

- Add a web login page for clinic staff with fields, submission states, and role-aware messaging.
- Add an authentication capability that validates credentials against the API and returns the authenticated user role needed by the frontend.
- Update role requirements so `owner` is treated as the full-access superadmin role while `secretary` and `therapist` retain their operational boundaries.
- Align shared role types, validation, and API responses with the owner/secretary/therapist role model.

## Capabilities

### New Capabilities
- `user-authentication`: Staff sign-in flow, authenticated session lookup, and frontend login entry for clinic users.

### Modified Capabilities
- `access-control`: Replace admin-oriented role expectations with owner full-access behavior and preserve restricted access for secretary and therapist users.

## Impact

- Affected code: `apps/web` login UI and app shell behavior, `apps/api` auth routes and session responses, `packages/shared` role constants/types/validation.
- APIs: `POST /api/auth/login`, `POST /api/auth/logout`, and `GET /api/auth/me` will move from scaffold responses toward role-aware auth behavior.
- Dependencies and systems: frontend-to-API auth integration, shared role contracts, and existing access control requirements.