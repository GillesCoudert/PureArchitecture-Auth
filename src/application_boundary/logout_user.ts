import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for LogoutUserUseCase (use case boundary, not DTO)
 */
export type LogoutUserInput = {
    accessToken: string;
};

/**
 * Output type for LogoutUserUseCase (use case boundary, not DTO)
 */
export type LogoutUserOutput = void;

/**
 * Interface for the Logout User use case.
 *
 * @interface LogoutUserUseCase
 */
export interface LogoutUserUseCase {
    /**
     * Logs out a user and invalidates their session.
     *
     * @param {LogoutUserInput} input - The token data
     * @returns {ResultAsync<LogoutUserOutput>} A ResultAsync indicating success or failure
     */
    execute(input: LogoutUserInput): ResultAsync<LogoutUserOutput>;
}
