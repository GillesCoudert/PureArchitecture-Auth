import { ResultAsync, Failure } from '@gilles-coudert/pure-trace';
import { RequestPasswordResetUseCase as RequestPasswordResetUseCaseInterface, RequestPasswordResetInput } from '../../application_boundary/request_password_reset';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';
import { Email } from '../../domain/value_objects/email';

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
        //>
        //> > fr: Validation et création de l'Email.
        //> > en: Validation and creation of Email.
        //>
        const emailResult = Email.create(input.email);
        if (emailResult instanceof Failure) {
            return ResultAsync.liftResult(emailResult);
        }
        const email = emailResult.value;

        //>
        //> > fr: Demande de réinitialisation via le provider.
        //> > en: Password reset request via the provider.
        //>
        return this.authenticationProvider.requestPasswordReset(email);
    }
}
