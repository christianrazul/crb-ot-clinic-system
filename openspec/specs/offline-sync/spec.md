# Offline Sync Specification

## Purpose
Define offline-first behavior, sync queue handling, and conflict outcomes.

### Requirement: Local-first write path
The system SHALL persist writes to local storage before network synchronization.

#### Scenario: Secretary records payment while offline
- **WHEN** network connectivity is unavailable and a payment is submitted
- **THEN** the system SHALL save the payment locally and enqueue it for sync

### Requirement: Push and pull sync cycles
The sync engine SHALL push unsynced mutations and pull remote deltas using watermarks.

#### Scenario: Connectivity restored
- **WHEN** the client detects connectivity after offline operations
- **THEN** the sync engine SHALL attempt batch push and subsequent pull since last sync watermark

### Requirement: Conflict handling for critical records
The system SHALL resolve write conflicts with last-write-wins and flag payment conflicts for review.

#### Scenario: Conflicting payment update
- **WHEN** both local and server versions of a payment differ at sync time
- **THEN** the system SHALL preserve the server-applied version and flag a conflict record for admin review
