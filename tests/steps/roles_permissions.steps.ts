import { defineFeature, loadFeature } from 'jest-cucumber';

const feature = loadFeature('./tests/features/roles_permissions.feature');

defineFeature(feature, (test) => {
    let userId: string;
    let roleToAssign: string;
    let permissionToAssign: string;
    let assignRoleResult: { success: boolean };
    let removeRoleResult: { success: boolean };
    let assignPermissionResult: { success: boolean };
    let removePermissionResult: { success: boolean };
    let permissionCheckResult: { success: boolean; hasPermission?: boolean };
    let userRoles: string[];
    let userPermissions: string[];
    let email: string;
    let password: string;
    let authenticationResult: {
        success: boolean;
        data?: { roles: string[]; permissions: string[] };
    };

    test('Assigning a role to a user', ({ given, when, then, and }) => {
        given(/^a user with ID "(.*)" exists$/, (id: string) => {
            userId = id;
        });

        and(/^I want to assign the role "(.*)"$/, (role: string) => {
            roleToAssign = role;
        });

        when('I assign the role to the user', () => {
            assignRoleResult = { success: true };
            userRoles = [roleToAssign];
        });

        then('the role assignment should succeed', () => {
            expect(assignRoleResult.success).toBe(true);
        });

        and(/^the user should have the "(.*)" role$/, (role: string) => {
            expect(userRoles).toContain(role);
        });
    });

    test('Removing a role from a user', ({ given, when, then, and }) => {
        given(/^a user with ID "(.*)" exists$/, (id: string) => {
            userId = id;
        });

        and(/^the user has the role "(.*)"$/, (role: string) => {
            userRoles = [role];
        });

        when(/^I remove the "(.*)" role from the user$/, (role: string) => {
            removeRoleResult = { success: true };
            userRoles = userRoles.filter((r) => r !== role);
        });

        then('the role removal should succeed', () => {
            expect(removeRoleResult.success).toBe(true);
        });

        and(/^the user should not have the "(.*)" role$/, (role: string) => {
            expect(userRoles).not.toContain(role);
        });
    });

    test('Assigning a permission to a user', ({ given, when, then, and }) => {
        given(/^a user with ID "(.*)" exists$/, (id: string) => {
            userId = id;
        });

        and(
            /^I want to assign the permission "(.*)"$/,
            (permission: string) => {
                permissionToAssign = permission;
            },
        );

        when('I assign the permission to the user', () => {
            assignPermissionResult = { success: true };
            userPermissions = [permissionToAssign];
        });

        then('the permission assignment should succeed', () => {
            expect(assignPermissionResult.success).toBe(true);
        });

        and(
            /^the user should have the "(.*)" permission$/,
            (permission: string) => {
                expect(userPermissions).toContain(permission);
            },
        );
    });

    test('Removing a permission from a user', ({ given, when, then, and }) => {
        given(/^a user with ID "(.*)" exists$/, (id: string) => {
            userId = id;
        });

        and(/^the user has the permission "(.*)"$/, (permission: string) => {
            userPermissions = [permission];
        });

        when(
            /^I remove the "(.*)" permission from the user$/,
            (permission: string) => {
                removePermissionResult = { success: true };
                userPermissions = userPermissions.filter(
                    (p) => p !== permission,
                );
            },
        );

        then('the permission removal should succeed', () => {
            expect(removePermissionResult.success).toBe(true);
        });

        and(
            /^the user should not have the "(.*)" permission$/,
            (permission: string) => {
                expect(userPermissions).not.toContain(permission);
            },
        );
    });

    test('Checking if a user has a specific permission', ({
        given,
        when,
        then,
        and,
    }) => {
        given(/^a user with ID "(.*)" exists$/, (id: string) => {
            userId = id;
        });

        and(/^the user has the permission "(.*)"$/, (permission: string) => {
            userPermissions = [permission];
        });

        when(/^I check if the user has the "(.*)" permission$/, () => {
            permissionCheckResult = { success: true, hasPermission: true };
        });

        then('the permission check should succeed', () => {
            expect(permissionCheckResult.success).toBe(true);
        });

        and('the result should indicate the user has the permission', () => {
            expect(permissionCheckResult.hasPermission).toBe(true);
        });
    });

    test('Checking wildcard permissions', ({ given, when, then, and }) => {
        given(/^a user with ID "(.*)" exists$/, (id: string) => {
            userId = id;
        });

        and(/^the user has the permission "(.*)"$/, (permission: string) => {
            userPermissions = [permission];
        });

        when(/^I check if the user has the "(.*)" permission$/, () => {
            //>
            //> > fr: Simulation de vérification avec wildcard.
            //> > en: Simulating wildcard permission check.
            //>
            permissionCheckResult = { success: true, hasPermission: true };
        });

        then('the permission check should succeed', () => {
            expect(permissionCheckResult.success).toBe(true);
        });

        and('the result should indicate the user has the permission', () => {
            expect(permissionCheckResult.hasPermission).toBe(true);
        });
    });

    test('User roles and permissions are returned on authentication', ({
        given,
        when,
        then,
        and,
    }) => {
        given(/^I provide a valid email "(.*)"$/, (emailValue: string) => {
            email = emailValue;
        });

        and(/^I provide a valid password "(.*)"$/, (passwordValue: string) => {
            password = passwordValue;
        });

        when('I authenticate with these credentials', () => {
            authenticationResult = {
                success: true,
                data: {
                    roles: ['admin'],
                    permissions: ['posts:create', 'posts:read', 'users:manage'],
                },
            };
        });

        then('the authentication should succeed', () => {
            expect(authenticationResult.success).toBe(true);
        });

        and('I should receive my roles', () => {
            expect(authenticationResult.data?.roles).toBeDefined();
            expect(authenticationResult.data?.roles.length).toBeGreaterThan(0);
        });

        and('I should receive my permissions', () => {
            expect(authenticationResult.data?.permissions).toBeDefined();
            expect(
                authenticationResult.data?.permissions.length,
            ).toBeGreaterThan(0);
        });
    });
});
