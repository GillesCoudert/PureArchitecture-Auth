import { ResultAsync } from '@gilles-coudert/pure-trace';
import {
    VerifyEmailUseCase as VerifyEmailUseCaseInterface,
    VerifyEmailInput,
    VerifyEmailOutput,
} from '../../application_boundary/verify_email';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';

/**
 * Use case for verifying a user's email address.
 *
 * @class VerifyEmailUseCase
 * @implements {VerifyEmailUseCaseInterface}
 */
export class VerifyEmailUseCase implements VerifyEmailUseCaseInterface {
    constructor(
        private readonly authenticationProvider: AuthenticationProvider,
    ) {}

    /**
     * Executes the verify email use case.
     *
     * @param {VerifyEmailInput} input - The email verification data
     * @returns {ResultAsync<VerifyEmailOutput>} The updated user information
     */
    public execute(input: VerifyEmailInput): ResultAsync<VerifyEmailOutput> {
        return this.authenticationProvider
            .verifyEmail(input.verificationToken)
            .chainSuccess((userInfo) => {
                const output: VerifyEmailOutput = {
                    userId: userInfo.userId,
                    email: userInfo.email,
                    isEmailVerified: userInfo.isEmailVerified,
                    roles: userInfo.roles,
                    permissions: userInfo.permissions,
                    createdAt: userInfo.createdAt,
                    updatedAt: userInfo.updatedAt,
                };
                return ResultAsync.liftSuccess(output);
            });
    }
}
