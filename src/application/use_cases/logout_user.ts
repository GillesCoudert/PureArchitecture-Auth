import { ResultAsync } from '@gilles-coudert/pure-trace';
import { LogoutUserUseCase as LogoutUserUseCaseInterface, LogoutUserInput } from '../../application_boundary/logout_user';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';

/**
 * Use case for logging out a user and invalidating their session.
 *
 * @class LogoutUserUseCase
 * @implements {LogoutUserUseCaseInterface}
 */
export class LogoutUserUseCase implements LogoutUserUseCaseInterface {
    constructor(
        private readonly authenticationProvider: AuthenticationProvider,
    ) {}

    /**
     * Executes the logout user use case.
     *
     * @param {LogoutUserInput} input - The token data
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    public execute(input: LogoutUserInput): ResultAsync<void> {
        return this.authenticationProvider.signOut(input.accessToken);
    }
}
