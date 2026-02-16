import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for AuthenticateUserUseCase (use case boundary, not DTO)
 */
export type AuthenticateUserInput = {
    email: string;
    password: string;
};

/**
 * Output type for AuthenticateUserUseCase (use case boundary, not DTO)
 */
export type AuthenticateUserOutput = {
    userId: string;
    email: string;
    accessToken: string;
    refreshToken?: string;
    expiresAt: Date;
    isEmailVerified: boolean;
    roles: string[];
    permissions: string[];
};

/**
 * Interface for the Authenticate User use case.
 *
 * @interface AuthenticateUserUseCase
 */
export interface AuthenticateUserUseCase {
    /**
     * Authenticates a user with their credentials.
     *
     * @param {AuthenticateUserInput} input - The user credentials
     * @returns {ResultAsync<AuthenticateUserOutput>} The authentication result
     */
    execute(input: AuthenticateUserInput): ResultAsync<AuthenticateUserOutput>;
}
