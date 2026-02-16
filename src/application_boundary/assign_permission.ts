import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for AssignPermissionUseCase
 */
export type AssignPermissionInput = {
    userId: string;
    permission: string;
};

/**
 * Interface for the Assign Permission use case.
 *
 * @interface AssignPermissionUseCase
 */
export interface AssignPermissionUseCase {
    /**
     * Assigns a permission to a user.
     *
     * @param {AssignPermissionInput} input - The permission assignment data
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    execute(input: AssignPermissionInput): ResultAsync<void>;
}
