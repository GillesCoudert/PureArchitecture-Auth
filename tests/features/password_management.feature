Feature: Password Management
  As a user
  I want to request and complete password resets
  So that I can regain access if I forget my password

  Scenario: Successfully requesting a password reset
    Given I provide my registered email "user@example.com"
    When I request a password reset
    Then the request should succeed
    And I should receive a password reset email

  Scenario: Successfully resetting a password
    Given I have received a password reset token by email
    And I provide a new password "NewSecurePass456"
    When I submit the reset token with the new password
    Then the password reset should succeed
    And my password should be updated
