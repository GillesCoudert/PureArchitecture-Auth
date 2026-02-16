import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for VerifyEmailUseCase (use case boundary, not DTO)
 */
export type VerifyEmailInput = {
    verificationToken: string;
};

/**
 * Output type for VerifyEmailUseCase (use case boundary, not DTO)
 */
export type VerifyEmailOutput = {
    userId: string;
    email: string;
    isEmailVerified: boolean;
    roles: string[];
    permissions: string[];
    createdAt: Date;
    updatedAt: Date;
};

/**
 * Interface for the Verify Email use case.
 *
 * @interface VerifyEmailUseCase
 */
export interface VerifyEmailUseCase {
    /**
     * Verifies a user's email address using a verification token.
     *
     * @param {VerifyEmailInput} input - The email verification data
     * @returns {ResultAsync<VerifyEmailOutput>} The updated user information
     */
    execute(input: VerifyEmailInput): ResultAsync<VerifyEmailOutput>;
}
