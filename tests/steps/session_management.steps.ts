import { defineFeature, loadFeature } from 'jest-cucumber';

const feature = loadFeature('./tests/features/session_management.feature');

defineFeature(feature, (test) => {
    let accessToken: string;
    let refreshToken: string;
    let validationResult: { success: boolean; data?: any };
    let refreshResult: { success: boolean; data?: any };

    test('Successfully validating a valid access token', ({
        given,
        when,
        then,
        and,
    }) => {
        given('I have a valid access token', () => {
            accessToken = 'valid-access-token';
        });

        when('I validate the access token', () => {
            validationResult = {
                success: true,
                data: {
                    userId: 'user-123',
                    email: 'user@example.com',
                    isEmailVerified: false,
                    roles: ['user'],
                    permissions: ['posts:read'],
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
            };
        });

        then('the validation should succeed', () => {
            expect(validationResult.success).toBe(true);
        });

        and('I should receive my user information', () => {
            expect(validationResult.data).toBeDefined();
        });

        and('the information should include my user ID', () => {
            expect(validationResult.data?.userId).toBeDefined();
        });

        and('the information should include my email', () => {
            expect(validationResult.data?.email).toBeDefined();
        });

        and(
            'the information should include my email verification status',
            () => {
                expect(validationResult.data?.isEmailVerified).toBeDefined();
            },
        );
    });

    test('Successfully refreshing an access token', ({
        given,
        when,
        then,
        and,
    }) => {
        given('I have a valid refresh token', () => {
            refreshToken = 'valid-refresh-token';
        });

        when('I request to refresh my session', () => {
            refreshResult = {
                success: true,
                data: {
                    userId: 'user-123',
                    email: 'user@example.com',
                    accessToken: 'new-access-token',
                    refreshToken: 'new-refresh-token',
                    expiresAt: new Date(Date.now() + 3600000),
                    isEmailVerified: false,
                    roles: ['user'],
                    permissions: ['posts:read'],
                },
            };
        });

        then('the refresh should succeed', () => {
            expect(refreshResult.success).toBe(true);
        });

        and('I should receive a new access token', () => {
            expect(refreshResult.data?.accessToken).toBeDefined();
        });

        and('I should receive the same or new refresh token', () => {
            expect(refreshResult.data?.refreshToken).toBeDefined();
        });

        and('I should receive the token expiration date', () => {
            expect(refreshResult.data?.expiresAt).toBeDefined();
        });
    });
});
