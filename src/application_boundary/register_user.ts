import {
    PureParameters,
    PureUseCase,
    Requester,
} from '@gilles-coudert/pure-architecture';
import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for RegisterUserUseCase (use case boundary, not DTO)
 */
export interface RegisterUserInput extends PureParameters<Requester> {
    email: string;
    password: string;
}

/**
 * Output type for RegisterUserUseCase (use case boundary, not DTO)
 */
export type RegisterUserOutput = {
    userId: string;
    email: string;
    accessToken: string;
    refreshToken?: string;
    expiresAt: Date;
    isEmailVerified: boolean;
    roles: string[];
    permissions: string[];
};

/**
 * Interface for the Register User use case.
 *
 * @interface RegisterUserUseCase
 */
export interface RegisterUserUseCase extends PureUseCase<
    Requester,
    RegisterUserOutput
> {
    /**
     * Registers a new user.
     *
     * @param {RegisterUserInput} input - The user registration data
     * @returns {ResultAsync<RegisterUserOutput>} The authentication result
     */
    execute(input: RegisterUserInput): ResultAsync<RegisterUserOutput>;
}
