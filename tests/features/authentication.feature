Feature: User Authentication
  As a user
  I want to register, sign in, and sign out
  So that I can access the application securely

  Scenario: Successfully registering a new user
    Given I provide a valid email "user@example.com"
    And I provide a valid password "SecurePass123"
    When I register a new account
    Then the registration should succeed
    And I should receive a user ID
    And I should receive an access token
    And I should receive a refresh token

  Scenario: Successfully authenticating with valid credentials
    Given I provide a valid email "user@example.com"
    And I provide a valid password "SecurePass123"
    When I authenticate with these credentials
    Then the authentication should succeed
    And I should receive a user ID
    And I should receive an access token
    And I should receive a refresh token
    And I should receive the email verification status

  Scenario: Successfully logging out
    Given I have a valid access token
    When I request to log out
    Then the logout should succeed
    And my session should be invalidated
