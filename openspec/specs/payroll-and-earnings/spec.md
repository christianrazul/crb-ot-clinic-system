# Payroll And Earnings Specification

## Purpose
Define therapist and secretary daily payroll calculations and clinic earnings visibility.

### Requirement: Daily payroll generation
The system SHALL generate one payroll record per staff member per work date.

#### Scenario: Therapist daily pay computation
- **WHEN** daily payroll is computed for a therapist
- **THEN** computed pay SHALL equal completed session count multiplied by therapist per-session rate

#### Scenario: Secretary daily pay computation
- **WHEN** daily payroll is computed for a secretary
- **THEN** computed pay SHALL equal configured secretary daily rate

### Requirement: Payroll approval and payment states
Payroll records SHALL move through `draft`, `approved`, and `paid` states.

#### Scenario: Admin approves payroll
- **WHEN** an admin approves a draft payroll record
- **THEN** the record SHALL transition to `approved` and store approver metadata

### Requirement: Clinic margin reporting
The system SHALL compute clinic earnings as collected client fees minus therapist pay.

#### Scenario: Earnings summary by session type
- **WHEN** admin requests earnings report for a date range
- **THEN** the system SHALL return margin totals grouped by session type
