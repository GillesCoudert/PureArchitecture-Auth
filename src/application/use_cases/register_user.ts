import { ResultAsync } from '@gilles-coudert/pure-trace';
import {
    RegisterUserUseCase as RegisterUserUseCaseInterface,
    RegisterUserInput,
    RegisterUserOutput,
} from '../../application_boundary/register_user';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';

/**
 * Use case for registering a new user.
 *
 * @class RegisterUserUseCase
 * @implements {RegisterUserUseCaseInterface}
 */
export class RegisterUserUseCase implements RegisterUserUseCaseInterface {
    constructor(
        private readonly authenticationProvider: AuthenticationProvider,
    ) {}

    /**
     * Executes the register user use case.
     *
     * @param {RegisterUserInput} input - The user registration data
     * @returns {ResultAsync<RegisterUserOutput>} The authentication result
     */
    public execute(input: RegisterUserInput): ResultAsync<RegisterUserOutput> {
        return this.authenticationProvider
            .signUp(input.email, input.password)
            .chainSuccess((authData) => {
                const output: RegisterUserOutput = {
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
