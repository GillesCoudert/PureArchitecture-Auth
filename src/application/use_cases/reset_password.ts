import { ResultAsync, Failure } from '@gilles-coudert/pure-trace';
import { ResetPasswordUseCase as ResetPasswordUseCaseInterface, ResetPasswordInput } from '../../application_boundary/reset_password';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';
import { Token } from '../../domain/value_objects/token';
import { Password } from '../../domain/value_objects/password';

/**
 * Use case for resetting a user's password.
 *
 * @class ResetPasswordUseCase
 * @implements {ResetPasswordUseCaseInterface}
 */
export class ResetPasswordUseCase implements ResetPasswordUseCaseInterface {
    constructor(
        private readonly authenticationProvider: AuthenticationProvider,
    ) {}

    /**
     * Executes the reset password use case.
     *
     * @param {ResetPasswordInput} input - The password reset data
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    public execute(input: ResetPasswordInput): ResultAsync<void> {
        //>
        //> > fr: Validation et création du Token.
        //> > en: Validation and creation of Token.
        //>
        const tokenResult = Token.create(input.resetToken);
        if (tokenResult instanceof Failure) {
            return ResultAsync.liftResult(tokenResult);
        }
        const resetToken = tokenResult.value;

        //>
        //> > fr: Validation et création du Password.
        //> > en: Validation and creation of Password.
        //>
        const passwordResult = Password.create(input.newPassword);
        if (passwordResult instanceof Failure) {
            return ResultAsync.liftResult(passwordResult);
        }
        const newPassword = passwordResult.value;

        //>
        //> > fr: Réinitialisation du mot de passe via le provider.
        //> > en: Password reset via the provider.
        //>
        return this.authenticationProvider.resetPassword(
            resetToken,
            newPassword,
        );
    }
}
