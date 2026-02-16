import { ResultAsync, Failure } from '@gilles-coudert/pure-trace';
import { RegisterUserUseCase as RegisterUserUseCaseInterface, RegisterUserInput, RegisterUserOutput } from '../../application_boundary/register_user';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';
import { Email } from '../../domain/value_objects/email';
import { Password } from '../../domain/value_objects/password';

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
    public execute(
        input: RegisterUserInput,
    ): ResultAsync<RegisterUserOutput> {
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
        //> > fr: Inscription via le provider.
        //> > en: Registration via the provider.
        //>
        return this.authenticationProvider
            .signUp(email, password, input.metadata)
            .chainSuccess((authData) => {
                const output: RegisterUserOutput = {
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
