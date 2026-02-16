import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for RegisterUserUseCase (use case boundary, not DTO)
 */
export type RegisterUserInput = {
    email: string;
    password: string;
    metadata?: Record<string, unknown>;
};

/**
 * Output type for RegisterUserUseCase (use case boundary, not DTO)
 */
export type RegisterUserOutput = {
    userId: string;
    email: string;
    accessToken: string;
    refreshToken?: string;
    expiresAt: Date;
    isEmailVerified: boolean;
    metadata?: Record<string, unknown>;
};

/**
 * Interface for the Register User use case.
 *
 * @interface RegisterUserUseCase
 */
export interface RegisterUserUseCase {
    /**
     * Registers a new user.
     *
     * @param {RegisterUserInput} input - The user registration data
     * @returns {ResultAsync<RegisterUserOutput>} The authentication result
     */
    execute(input: RegisterUserInput): ResultAsync<RegisterUserOutput>;
}
