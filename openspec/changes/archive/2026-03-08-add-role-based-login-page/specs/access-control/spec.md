## MODIFIED Requirements

### Requirement: Role-based route enforcement
The system SHALL enforce role authorization on every API route and frontend protected page using the roles `owner`, `secretary`, and `therapist`.

#### Scenario: Owner accesses administrative modules
- **WHEN** an authenticated user with role `owner` requests payroll, settings, reports, or equivalent administrative resources
- **THEN** the system SHALL authorize access and return the requested resource

#### Scenario: Secretary attempts payroll access
- **WHEN** an authenticated user with role `secretary` requests payroll routes or views
- **THEN** the system SHALL deny access with an authorization error