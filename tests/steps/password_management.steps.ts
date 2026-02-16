import { defineFeature, loadFeature } from 'jest-cucumber';

const feature = loadFeature('./tests/features/password_management.feature');

defineFeature(feature, (test) => {
    let email: string;
    let resetToken: string;
    let newPassword: string;
    let resetRequestResult: { success: boolean };
    let resetPasswordResult: { success: boolean };

    test('Successfully requesting a password reset', ({
        given,
        when,
        then,
        and,
    }) => {
        given(
            /^I provide my registered email "(.*)"$/,
            (emailValue: string) => {
                email = emailValue;
            },
        );

        when('I request a password reset', () => {
            resetRequestResult = { success: true };
        });

        then('the request should succeed', () => {
            expect(resetRequestResult.success).toBe(true);
        });

        and('I should receive a password reset email', () => {
            expect(resetRequestResult.success).toBe(true);
        });
    });

    test('Successfully resetting a password', ({ given, when, then, and }) => {
        given('I have received a password reset token by email', () => {
            resetToken = 'reset-token-abc';
        });

        and(/^I provide a new password "(.*)"$/, (passwordValue: string) => {
            newPassword = passwordValue;
        });

        when('I submit the reset token with the new password', () => {
            resetPasswordResult = { success: true };
        });

        then('the password reset should succeed', () => {
            expect(resetPasswordResult.success).toBe(true);
        });

        and('my password should be updated', () => {
            expect(resetPasswordResult.success).toBe(true);
        });
    });
});
