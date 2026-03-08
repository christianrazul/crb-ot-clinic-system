# Access Control Specification

## Purpose
Define role-based and staff-type access boundaries for clinic users.

### Requirement: Role-based route enforcement
The system SHALL enforce role authorization on every API route and frontend protected page using the roles `owner`, `secretary`, and `therapist`.

#### Scenario: Owner accesses administrative modules
- **WHEN** an authenticated user with role `owner` requests payroll, settings, reports, or equivalent administrative resources
- **THEN** the system SHALL authorize access and return the requested resource

#### Scenario: Secretary attempts payroll access
- **WHEN** an authenticated user with role `secretary` requests payroll routes or views
- **THEN** the system SHALL deny access with an authorization error

### Requirement: Therapist data isolation
The system SHALL restrict therapists to their own schedule, assigned clients, and session notes.

#### Scenario: Therapist reads own session list
- **WHEN** a therapist requests sessions filtered to their user id
- **THEN** the system SHALL return only therapist-owned sessions

#### Scenario: Therapist requests payment records
- **WHEN** a therapist requests payment or financial endpoints
- **THEN** the system SHALL deny access and SHALL NOT reveal financial data
