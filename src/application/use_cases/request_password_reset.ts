import { ResultAsync } from '@gilles-coudert/pure-trace';
import { RequestPasswordResetUseCase as RequestPasswordResetUseCaseInterface, RequestPasswordResetInput } from '../../application_boundary/request_password_reset';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';

/**
 * Use case for requesting a password reset.
 *
 * @class RequestPasswordResetUseCase
 * @implements {RequestPasswordResetUseCaseInterface}
 */
export class RequestPasswordResetUseCase implements RequestPasswordResetUseCaseInterface {
    constructor(
        private readonly authenticationProvider: AuthenticationProvider,
    ) {}

    /**
     * Executes the request password reset use case.
     *
     * @param {RequestPasswordResetInput} input - The password reset request data
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    public execute(input: RequestPasswordResetInput): ResultAsync<void> {
        return this.authenticationProvider.requestPasswordReset(input.email);
    }
}
