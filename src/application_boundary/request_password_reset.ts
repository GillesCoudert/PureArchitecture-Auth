import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for RequestPasswordResetUseCase (use case boundary, not DTO)
 */
export type RequestPasswordResetInput = {
    email: string;
};

/**
 * Output type for RequestPasswordResetUseCase (use case boundary, not DTO)
 */
export type RequestPasswordResetOutput = void;

/**
 * Interface for the Request Password Reset use case.
 *
 * @interface RequestPasswordResetUseCase
 */
export interface RequestPasswordResetUseCase {
    /**
     * Requests a password reset for a user.
     *
     * @param {RequestPasswordResetInput} input - The password reset request data
     * @returns {ResultAsync<RequestPasswordResetOutput>} A ResultAsync indicating success or failure
     */
    execute(
        input: RequestPasswordResetInput,
    ): ResultAsync<RequestPasswordResetOutput>;
}
