# Payment And Credits Specification

## Purpose
Define payment recording, partial balances, advance credits, and government assistance tracking.

### Requirement: Centavo-accurate payment storage
The system SHALL store all monetary values as integer centavos.

#### Scenario: Session payment entry
- **WHEN** a secretary records a payment for a session
- **THEN** the amount SHALL be persisted as an integer centavo value

### Requirement: Partial and outstanding balances
The system SHALL allow partial payments and compute remaining balances per session.

#### Scenario: Partial payment recorded
- **WHEN** a payment amount is less than session fee
- **THEN** the system SHALL mark the session as partially paid with the correct remaining balance

### Requirement: Advance payment credits
The system SHALL create and track client credits for payments made in advance of specific sessions.

#### Scenario: Advance payment creates credit
- **WHEN** a secretary records an advance payment
- **THEN** the system SHALL create a client credit record with original and remaining centavo amounts

#### Scenario: Credit applied to payment
- **WHEN** a secretary applies a client credit to a session payment
- **THEN** the system SHALL decrement credit remaining amount and link the application to the payment flow

### Requirement: Government assistance claim lifecycle
Government assistance payments SHALL track assistance type, reference, and claim status.

#### Scenario: Promissory payment starts pending
- **WHEN** a payment is recorded with method `govt_assistance`
- **THEN** the system SHALL require assistance type and reference number and set status to `pending_claim`

#### Scenario: Claim status update
- **WHEN** admin or secretary updates a government assistance payment status
- **THEN** the system SHALL persist `claimed` or `rejected` and maintain auditability
