import { ResultAsync, Failure } from '@gilles-coudert/pure-trace';
import { ValidateSessionUseCase as ValidateSessionUseCaseInterface, ValidateSessionInput, ValidateSessionOutput } from '../../application_boundary/validate_session';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';
import { Token } from '../../domain/value_objects/token';

/**
 * Use case for validating a user session and returning user information.
 *
 * @class ValidateSessionUseCase
 * @implements {ValidateSessionUseCaseInterface}
 */
export class ValidateSessionUseCase implements ValidateSessionUseCaseInterface {
    constructor(
        private readonly authenticationProvider: AuthenticationProvider,
    ) {}

    /**
     * Executes the validate session use case.
     *
     * @param {ValidateSessionInput} input - The token data
     * @returns {ResultAsync<ValidateSessionOutput>} The user information if the session is valid
     */
    public execute(input: ValidateSessionInput): ResultAsync<ValidateSessionOutput> {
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
        //> > fr: Validation du token via le provider.
        //> > en: Token validation via the provider.
        //>
        return this.authenticationProvider
            .validateAccessToken(token)
            .chainSuccess((userInfo) => {
                const output: ValidateSessionOutput = {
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
