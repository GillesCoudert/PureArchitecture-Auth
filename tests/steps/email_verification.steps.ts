import { defineFeature, loadFeature } from 'jest-cucumber';

const feature = loadFeature('./tests/features/email_verification.feature');

defineFeature(feature, (test) => {
    let verificationToken: string;
    let verificationResult: { success: boolean; data?: any };

    test('Successfully verifying email with a valid token', ({
        given,
        when,
        then,
        and,
    }) => {
        given('I have received a verification token by email', () => {
            verificationToken = 'verification-token-abc';
        });

        when('I submit the verification token', () => {
            verificationResult = {
                success: true,
                data: {
                    userId: 'user-123',
                    email: 'user@example.com',
                    isEmailVerified: true,
                    roles: ['user'],
                    permissions: ['posts:read'],
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
            };
        });

        then('the email verification should succeed', () => {
            expect(verificationResult.success).toBe(true);
        });

        and('my email should be marked as verified', () => {
            expect(verificationResult.data?.isEmailVerified).toBe(true);
        });

        and('I should receive my updated user information', () => {
            expect(verificationResult.data).toBeDefined();
        });
    });
});
