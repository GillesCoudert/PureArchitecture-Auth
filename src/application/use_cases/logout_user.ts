import { ResultAsync, Failure } from '@gilles-coudert/pure-trace';
import { LogoutUserUseCase as LogoutUserUseCaseInterface, LogoutUserInput } from '../../application_boundary/logout_user';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';
import { Token } from '../../domain/value_objects/token';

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
        //>
        //> > fr: Validation et création du Token.
        //> > en: Validation and creation of Token.
        //>
        const tokenResult = Token.create(input.accessToken);
        if (tokenResult instanceof Failure) {
            return ResultAsync.liftResult(tokenResult);
        }
        const token = tokenResult.value;

        //>
        //> > fr: Déconnexion via le provider.
        //> > en: Logout via the provider.
        //>
        return this.authenticationProvider.signOut(token);
    }
}
