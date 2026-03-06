## ADDED Requirements

### Requirement: OpenSpec project configuration
The repository SHALL include `openspec/config.yaml` selecting the active schema and project context.

#### Scenario: OpenSpec instructions resolve project schema
- **WHEN** a developer runs an OpenSpec `instructions` command
- **THEN** the command SHALL resolve schema and project rules from `openspec/config.yaml`

### Requirement: Baseline source-of-truth specifications
The repository SHALL include baseline specs under `openspec/specs/` for key business domains.

#### Scenario: Capability references existing source specs
- **WHEN** a new change modifies an existing capability
- **THEN** authors SHALL reference the corresponding baseline spec under `openspec/specs/<capability>/spec.md`

### Requirement: Starter change availability
The repository SHALL include at least one active change with proposal, specs, design, and tasks artifacts.

#### Scenario: Change status reporting
- **WHEN** a developer runs `openspec status --change <name>`
- **THEN** OpenSpec SHALL report artifact readiness/completion for that change
