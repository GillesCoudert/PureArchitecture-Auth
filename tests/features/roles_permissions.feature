Feature: Role and Permission Management
  As a system administrator
  I want to manage user roles and permissions
  So that I can control access to system resources

  Scenario: Assigning a role to a user
    Given a user with ID "user-123" exists
    And I want to assign the role "admin"
    When I assign the role to the user
    Then the role assignment should succeed
    And the user should have the "admin" role

  Scenario: Removing a role from a user
    Given a user with ID "user-123" exists
    And the user has the role "moderator"
    When I remove the "moderator" role from the user
    Then the role removal should succeed
    And the user should not have the "moderator" role

  Scenario: Assigning a permission to a user
    Given a user with ID "user-123" exists
    And I want to assign the permission "posts:create"
    When I assign the permission to the user
    Then the permission assignment should succeed
    And the user should have the "posts:create" permission

  Scenario: Removing a permission from a user
    Given a user with ID "user-123" exists
    And the user has the permission "posts:delete"
    When I remove the "posts:delete" permission from the user
    Then the permission removal should succeed
    And the user should not have the "posts:delete" permission

  Scenario: Checking if a user has a specific permission
    Given a user with ID "user-123" exists
    And the user has the permission "posts:read"
    When I check if the user has the "posts:read" permission
    Then the permission check should succeed
    And the result should indicate the user has the permission

  Scenario: Checking wildcard permissions
    Given a user with ID "user-123" exists
    And the user has the permission "posts:*"
    When I check if the user has the "posts:create" permission
    Then the permission check should succeed
    And the result should indicate the user has the permission

  Scenario: User roles and permissions are returned on authentication
    Given I provide a valid email "admin@example.com"
    And I provide a valid password "AdminPass123"
    When I authenticate with these credentials
    Then the authentication should succeed
    And I should receive my roles
    And I should receive my permissions
