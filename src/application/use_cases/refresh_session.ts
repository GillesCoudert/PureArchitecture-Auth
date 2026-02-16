import { ResultAsync, Failure } from '@gilles-coudert/pure-trace';
import { RefreshSessionUseCase as RefreshSessionUseCaseInterface, RefreshSessionInput, RefreshSessionOutput } from '../../application_boundary/refresh_session';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';
import { Token } from '../../domain/value_objects/token';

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
        //>
        //> > fr: Validation et création du Token.
        //> > en: Validation and creation of Token.
        //>
        const tokenResult = Token.create(input.refreshToken);
        if (tokenResult instanceof Failure) {
            return ResultAsync.liftResult(tokenResult);
        }
        const refreshToken = tokenResult.value;

        //>
        //> > fr: Rafraîchissement de la session via le provider.
        //> > en: Refreshing the session via the provider.
        //>
        return this.authenticationProvider
            .refreshSession(refreshToken)
            .chainSuccess((authData) => {
                const output: RefreshSessionOutput = {
                    userId: authData.userId.getValue(),
                    email: authData.email.getValue(),
                    accessToken: authData.accessToken.getValue(),
                    refreshToken: authData.refreshToken?.getValue(),
                    expiresAt: authData.expiresAt,
                    isEmailVerified: authData.isEmailVerified,
                    metadata: authData.metadata,
                };
                return ResultAsync.liftSuccess(output);
            });
    }
}
