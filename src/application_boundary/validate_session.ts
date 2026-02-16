import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for ValidateSessionUseCase (use case boundary, not DTO)
 */
export type ValidateSessionInput = {
    accessToken: string;
};

/**
 * Output type for ValidateSessionUseCase (use case boundary, not DTO)
 */
export type ValidateSessionOutput = {
    userId: string;
    email: string;
    isEmailVerified: boolean;
    roles: string[];
    permissions: string[];
    createdAt: Date;
    updatedAt: Date;
};

/**
 * Interface for the Validate Session use case.
 *
 * @interface ValidateSessionUseCase
 */
export interface ValidateSessionUseCase {
    /**
     * Validates a user session and returns user information.
     *
     * @param {ValidateSessionInput} input - The token data
     * @returns {ResultAsync<ValidateSessionOutput>} The user information if the session is valid
     */
    execute(input: ValidateSessionInput): ResultAsync<ValidateSessionOutput>;
}
