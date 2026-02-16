Feature: Email Verification
  As a user
  I want to verify my email address
  So that I can confirm my identity and access full features

  Scenario: Successfully verifying email with a valid token
    Given I have received a verification token by email
    When I submit the verification token
    Then the email verification should succeed
    And my email should be marked as verified
    And I should receive my updated user information
