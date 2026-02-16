import { ResultAsync, Failure } from '@gilles-coudert/pure-trace';
import { VerifyEmailUseCase as VerifyEmailUseCaseInterface, VerifyEmailInput, VerifyEmailOutput } from '../../application_boundary/verify_email';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';
import { Token } from '../../domain/value_objects/token';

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
        //>
        //> > fr: Validation et création du Token.
        //> > en: Validation and creation of Token.
        //>
        const tokenResult = Token.create(input.verificationToken);
        if (tokenResult instanceof Failure) {
            return ResultAsync.liftResult(tokenResult);
        }
        const verificationToken = tokenResult.value;

        //>
        //> > fr: Vérification de l'email via le provider.
        //> > en: Email verification via the provider.
        //>
        return this.authenticationProvider
            .verifyEmail(verificationToken)
            .chainSuccess((userInfo) => {
                const output: VerifyEmailOutput = {
                    userId: userInfo.userId.getValue(),
                    email: userInfo.email.getValue(),
                    isEmailVerified: userInfo.isEmailVerified,
                    metadata: userInfo.metadata,
                    createdAt: userInfo.createdAt,
                    updatedAt: userInfo.updatedAt,
                };
                return ResultAsync.liftSuccess(output);
            });
    }
}
