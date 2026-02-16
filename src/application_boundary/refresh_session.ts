import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for RefreshSessionUseCase (use case boundary, not DTO)
 */
export type RefreshSessionInput = {
    refreshToken: string;
};

/**
 * Output type for RefreshSessionUseCase (use case boundary, not DTO)
 */
export type RefreshSessionOutput = {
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
 * Interface for the Refresh Session use case.
 *
 * @interface RefreshSessionUseCase
 */
export interface RefreshSessionUseCase {
    /**
     * Refreshes a user session using a refresh token.
     *
     * @param {RefreshSessionInput} input - The refresh token data
     * @returns {ResultAsync<RefreshSessionOutput>} The new authentication result
     */
    execute(input: RefreshSessionInput): ResultAsync<RefreshSessionOutput>;
}
