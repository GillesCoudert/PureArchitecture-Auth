import { ResultAsync } from '@gilles-coudert/pure-trace';
import {
    AuthenticateUserUseCase as AuthenticateUserUseCaseInterface,
    AuthenticateUserInput,
    AuthenticateUserOutput,
} from '../../application_boundary/authenticate_user';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';

/**
 * Use case for authenticating a user with email and password.
 *
 * @class AuthenticateUserUseCase
 * @implements {AuthenticateUserUseCaseInterface}
 */
export class AuthenticateUserUseCase implements AuthenticateUserUseCaseInterface {
    constructor(
        private readonly authenticationProvider: AuthenticationProvider,
    ) {}

    /**
     * Executes the authenticate user use case.
     *
     * @param {AuthenticateUserInput} input - The user credentials
     * @returns {ResultAsync<AuthenticateUserOutput>} The authentication result
     */
    public execute(
        input: AuthenticateUserInput,
    ): ResultAsync<AuthenticateUserOutput> {
        return this.authenticationProvider
            .signIn(input.email, input.password)
            .chainSuccess((authData) => {
                const output: AuthenticateUserOutput = {
                    userId: authData.userId,
                    email: authData.email,
                    accessToken: authData.accessToken,
                    refreshToken: authData.refreshToken,
                    expiresAt: authData.expiresAt,
                    isEmailVerified: authData.isEmailVerified,
                    roles: authData.roles,
                    permissions: authData.permissions,
                };
                return ResultAsync.liftSuccess(output);
            });
    }
}
