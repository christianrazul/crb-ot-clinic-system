# User Authentication Specification

## Purpose
Define the clinic staff sign-in flow, authenticated session lifecycle, and the role-aware login entry point for the web application.

### Requirement: Clinic staff can sign in from the web app
The system SHALL provide a login page that accepts clinic staff credentials and authenticates owner, secretary, and therapist users through the API.

#### Scenario: Successful owner sign-in
- **WHEN** a user with role `owner` submits valid email and password on the login page
- **THEN** the system SHALL create an authenticated session and return the signed-in user profile with role `owner`

#### Scenario: Invalid credentials
- **WHEN** a clinic user submits an email or password that does not match an existing account
- **THEN** the system SHALL reject the login attempt and display an authentication error without creating a session

### Requirement: Authenticated session state is available to the web shell
The system SHALL expose the active authenticated user to the frontend so the app can restore the session on load and allow sign-out.

#### Scenario: Existing session on app load
- **WHEN** the web app loads with a valid authenticated session cookie
- **THEN** the system SHALL return the current user identity and role so the app can render the authenticated shell instead of the login form

#### Scenario: User signs out
- **WHEN** an authenticated clinic user chooses to log out
- **THEN** the system SHALL clear the active session and return the web app to the login page state