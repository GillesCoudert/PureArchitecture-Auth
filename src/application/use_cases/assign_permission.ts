import { ResultAsync } from '@gilles-coudert/pure-trace';
import {
    AssignPermissionUseCase as AssignPermissionUseCaseInterface,
    AssignPermissionInput,
} from '../../application_boundary/assign_permission';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';

/**
 * Use case for assigning a permission to a user.
 *
 * @class AssignPermissionUseCase
 * @implements {AssignPermissionUseCaseInterface}
 */
export class AssignPermissionUseCase implements AssignPermissionUseCaseInterface {
    constructor(
        private readonly authenticationProvider: AuthenticationProvider,
    ) {}

    /**
     * Executes the assign permission use case.
     *
     * @param {AssignPermissionInput} input - The permission assignment data
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    public execute(input: AssignPermissionInput): ResultAsync<void> {
        return this.authenticationProvider.assignPermission(
            input.userId,
            input.permission,
        );
    }
}
