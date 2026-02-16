import { ResultAsync } from '@gilles-coudert/pure-trace';
import {
    RemovePermissionUseCase as RemovePermissionUseCaseInterface,
    RemovePermissionInput,
} from '../../application_boundary/remove_permission';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';

/**
 * Use case for removing a permission from a user.
 *
 * @class RemovePermissionUseCase
 * @implements {RemovePermissionUseCaseInterface}
 */
export class RemovePermissionUseCase implements RemovePermissionUseCaseInterface {
    constructor(
        private readonly authenticationProvider: AuthenticationProvider,
    ) {}

    /**
     * Executes the remove permission use case.
     *
     * @param {RemovePermissionInput} input - The permission removal data
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    public execute(input: RemovePermissionInput): ResultAsync<void> {
        return this.authenticationProvider.removePermission(
            input.userId,
            input.permission,
        );
    }
}
