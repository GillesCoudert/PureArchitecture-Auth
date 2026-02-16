import { ResultAsync } from '@gilles-coudert/pure-trace';
import { ResetPasswordUseCase as ResetPasswordUseCaseInterface, ResetPasswordInput } from '../../application_boundary/reset_password';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';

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
        return this.authenticationProvider.resetPassword(
            input.resetToken,
            input.newPassword,
        );
    }
}
