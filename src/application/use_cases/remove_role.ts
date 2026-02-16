import { ResultAsync } from '@gilles-coudert/pure-trace';
import {
    RemoveRoleUseCase as RemoveRoleUseCaseInterface,
    RemoveRoleInput,
} from '../../application_boundary/remove_role';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';

/**
 * Use case for removing a role from a user.
 *
 * @class RemoveRoleUseCase
 * @implements {RemoveRoleUseCaseInterface}
 */
export class RemoveRoleUseCase implements RemoveRoleUseCaseInterface {
    constructor(
        private readonly authenticationProvider: AuthenticationProvider,
    ) {}

    /**
     * Executes the remove role use case.
     *
     * @param {RemoveRoleInput} input - The role removal data
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    public execute(input: RemoveRoleInput): ResultAsync<void> {
        return this.authenticationProvider.removeRole(input.userId, input.role);
    }
}
