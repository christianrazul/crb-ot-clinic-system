# Clinic Operations Core Specification

## Purpose
Define the core clinic workflow from inquiry to completed therapy sessions and payment reconciliation.

### Requirement: Client lifecycle tracking
The system SHALL track each client through inquiry, evaluation, active treatment, and discharge statuses.

#### Scenario: Intake starts at inquiry
- **WHEN** a secretary creates a new client record
- **THEN** the client status SHALL default to `inquiry`

#### Scenario: Evaluation completion updates status
- **WHEN** evaluation notes are saved after an evaluation session
- **THEN** the client status SHALL transition to `evaluation_complete`

### Requirement: Session scheduling constraints
The system SHALL prevent therapist double-booking and SHALL capture the session type for every scheduled slot.

#### Scenario: Double-booking conflict detected
- **WHEN** a secretary schedules a session that overlaps an existing session for the same therapist
- **THEN** the system SHALL reject scheduling with a conflict response

#### Scenario: Session type required
- **WHEN** a user creates or updates a session
- **THEN** the system SHALL require one of the supported session type values

### Requirement: Session completion flow
The system SHALL support check-in, in-progress, and completed states with therapist notes.

#### Scenario: Secretary checks in a scheduled client
- **WHEN** a secretary performs check-in for a scheduled session
- **THEN** the session status SHALL transition to `checked_in` and record check-in metadata

#### Scenario: Therapist completes session notes
- **WHEN** a therapist saves session notes on an active session
- **THEN** the session status SHALL transition to `completed`
