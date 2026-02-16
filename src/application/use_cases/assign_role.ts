import { ResultAsync } from '@gilles-coudert/pure-trace';
import {
    AssignRoleUseCase as AssignRoleUseCaseInterface,
    AssignRoleInput,
} from '../../application_boundary/assign_role';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';

/**
 * Use case for assigning a role to a user.
 *
 * @class AssignRoleUseCase
 * @implements {AssignRoleUseCaseInterface}
 */
export class AssignRoleUseCase implements AssignRoleUseCaseInterface {
    constructor(
        private readonly authenticationProvider: AuthenticationProvider,
    ) {}

    /**
     * Executes the assign role use case.
     *
     * @param {AssignRoleInput} input - The role assignment data
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    public execute(input: AssignRoleInput): ResultAsync<void> {
        return this.authenticationProvider.assignRole(input.userId, input.role);
    }
}
