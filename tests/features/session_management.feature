Feature: Session Management
  As a user
  I want to manage my authentication sessions
  So that I can maintain secure access to the application

  Scenario: Successfully validating a valid access token
    Given I have a valid access token
    When I validate the access token
    Then the validation should succeed
    And I should receive my user information
    And the information should include my user ID
    And the information should include my email
    And the information should include my email verification status

  Scenario: Successfully refreshing an access token
    Given I have a valid refresh token
    When I request to refresh my session
    Then the refresh should succeed
    And I should receive a new access token
    And I should receive the same or new refresh token
    And I should receive the token expiration date
