import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for RemovePermissionUseCase
 */
export type RemovePermissionInput = {
    userId: string;
    permission: string;
};

/**
 * Interface for the Remove Permission use case.
 *
 * @interface RemovePermissionUseCase
 */
export interface RemovePermissionUseCase {
    /**
     * Removes a permission from a user.
     *
     * @param {RemovePermissionInput} input - The permission removal data
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    execute(input: RemovePermissionInput): ResultAsync<void>;
}
