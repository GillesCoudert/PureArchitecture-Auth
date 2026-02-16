import { ResultAsync } from '@gilles-coudert/pure-trace';
import {
    RefreshSessionUseCase as RefreshSessionUseCaseInterface,
    RefreshSessionInput,
    RefreshSessionOutput,
} from '../../application_boundary/refresh_session';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';

/**
 * Use case for refreshing a user session using a refresh token.
 *
 * @class RefreshSessionUseCase
 * @implements {RefreshSessionUseCaseInterface}
 */
export class RefreshSessionUseCase implements RefreshSessionUseCaseInterface {
    constructor(
        private readonly authenticationProvider: AuthenticationProvider,
    ) {}

    /**
     * Executes the refresh session use case.
     *
     * @param {RefreshSessionInput} input - The refresh token data
     * @returns {ResultAsync<RefreshSessionOutput>} The new authentication result
     */
    public execute(
        input: RefreshSessionInput,
    ): ResultAsync<RefreshSessionOutput> {
        return this.authenticationProvider
            .refreshSession(input.refreshToken)
            .chainSuccess((authData) => {
                const output: RefreshSessionOutput = {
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
