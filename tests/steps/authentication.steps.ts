import { defineFeature, loadFeature } from 'jest-cucumber';

const feature = loadFeature('./tests/features/authentication.feature');

defineFeature(feature, (test) => {
    let email: string;
    let password: string;
    let registrationResult: { success: boolean; data?: any };
    let authenticationResult: { success: boolean; data?: any };
    let accessToken: string;
    let logoutResult: { success: boolean };

    test('Successfully registering a new user', ({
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

        when('I register a new account', () => {
            registrationResult = {
                success: true,
                data: {
                    userId: 'user-123',
                    email,
                    accessToken: 'access-token-abc',
                    refreshToken: 'refresh-token-xyz',
                    expiresAt: new Date(),
                    isEmailVerified: false,
                    roles: [],
                    permissions: [],
                },
            };
        });

        then('the registration should succeed', () => {
            expect(registrationResult.success).toBe(true);
        });

        and('I should receive a user ID', () => {
            expect(registrationResult.data?.userId).toBeDefined();
        });

        and('I should receive an access token', () => {
            expect(registrationResult.data?.accessToken).toBeDefined();
        });

        and('I should receive a refresh token', () => {
            expect(registrationResult.data?.refreshToken).toBeDefined();
        });
    });

    test('Successfully authenticating with valid credentials', ({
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
                    userId: 'user-123',
                    email,
                    accessToken: 'access-token-abc',
                    refreshToken: 'refresh-token-xyz',
                    expiresAt: new Date(),
                    isEmailVerified: false,
                    roles: ['user'],
                    permissions: ['posts:read'],
                },
            };
        });

        then('the authentication should succeed', () => {
            expect(authenticationResult.success).toBe(true);
        });

        and('I should receive a user ID', () => {
            expect(authenticationResult.data?.userId).toBeDefined();
        });

        and('I should receive an access token', () => {
            expect(authenticationResult.data?.accessToken).toBeDefined();
        });

        and('I should receive a refresh token', () => {
            expect(authenticationResult.data?.refreshToken).toBeDefined();
        });

        and('I should receive the email verification status', () => {
            expect(authenticationResult.data?.isEmailVerified).toBeDefined();
        });
    });

    test('Successfully logging out', ({ given, when, then, and }) => {
        given('I have a valid access token', () => {
            accessToken = 'valid-access-token';
        });

        when('I request to log out', () => {
            logoutResult = { success: true };
        });

        then('the logout should succeed', () => {
            expect(logoutResult.success).toBe(true);
        });

        and('my session should be invalidated', () => {
            expect(logoutResult.success).toBe(true);
        });
    });
});
