import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for ResetPasswordUseCase (use case boundary, not DTO)
 */
export type ResetPasswordInput = {
    resetToken: string;
    newPassword: string;
};

/**
 * Output type for ResetPasswordUseCase (use case boundary, not DTO)
 */
export type ResetPasswordOutput = void;

/**
 * Interface for the Reset Password use case.
 *
 * @interface ResetPasswordUseCase
 */
export interface ResetPasswordUseCase {
    /**
     * Resets a user's password using a reset token.
     *
     * @param {ResetPasswordInput} input - The password reset data
     * @returns {ResultAsync<ResetPasswordOutput>} A ResultAsync indicating success or failure
     */
    execute(input: ResetPasswordInput): ResultAsync<ResetPasswordOutput>;
}
