import { ResultAsync, Failure } from '@gilles-coudert/pure-trace';
import { AuthenticateUserUseCase as AuthenticateUserUseCaseInterface, AuthenticateUserInput, AuthenticateUserOutput } from '../../application_boundary/authenticate_user';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';
import { Email } from '../../domain/value_objects/email';
import { Password } from '../../domain/value_objects/password';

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
        //>
        //> > fr: Validation et création des Value Objects.
        //> > en: Validation and creation of Value Objects.
        //>
        const emailResult = Email.create(input.email);
        if (emailResult instanceof Failure) {
            return ResultAsync.liftResult(emailResult);
        }
        const email = emailResult.value;

        const passwordResult = Password.create(input.password);
        if (passwordResult instanceof Failure) {
            return ResultAsync.liftResult(passwordResult);
        }
        const password = passwordResult.value;

        //>
        //> > fr: Authentification via le provider.
        //> > en: Authentication via the provider.
        //>
        return this.authenticationProvider
            .signIn(email, password)
            .chainSuccess((authData) => {
                const output: AuthenticateUserOutput = {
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
