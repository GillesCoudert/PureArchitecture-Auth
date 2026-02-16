import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for RemoveRoleUseCase
 */
export type RemoveRoleInput = {
    userId: string;
    role: string;
};

/**
 * Interface for the Remove Role use case.
 *
 * @interface RemoveRoleUseCase
 */
export interface RemoveRoleUseCase {
    /**
     * Removes a role from a user.
     *
     * @param {RemoveRoleInput} input - The role removal data
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    execute(input: RemoveRoleInput): ResultAsync<void>;
}
