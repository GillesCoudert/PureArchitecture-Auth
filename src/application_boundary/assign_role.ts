import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for AssignRoleUseCase
 */
export type AssignRoleInput = {
    userId: string;
    role: string;
};

/**
 * Interface for the Assign Role use case.
 *
 * @interface AssignRoleUseCase
 */
export interface AssignRoleUseCase {
    /**
     * Assigns a role to a user.
     *
     * @param {AssignRoleInput} input - The role assignment data
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    execute(input: AssignRoleInput): ResultAsync<void>;
}
