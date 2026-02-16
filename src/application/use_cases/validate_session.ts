import { ResultAsync } from '@gilles-coudert/pure-trace';
import {
    ValidateSessionUseCase as ValidateSessionUseCaseInterface,
    ValidateSessionInput,
    ValidateSessionOutput,
} from '../../application_boundary/validate_session';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';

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
    public execute(
        input: ValidateSessionInput,
    ): ResultAsync<ValidateSessionOutput> {
        return this.authenticationProvider
            .validateAccessToken(input.accessToken)
            .chainSuccess((userInfo) => {
                const output: ValidateSessionOutput = {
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
