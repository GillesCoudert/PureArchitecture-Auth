import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * Input type for CheckPermissionUseCase
 */
export type CheckPermissionInput = {
    userId: string;
    permission: string;
};

/**
 * Output type for CheckPermissionUseCase
 */
export type CheckPermissionOutput = {
    hasPermission: boolean;
};

/**
 * Interface for the Check Permission use case.
 *
 * @interface CheckPermissionUseCase
 */
export interface CheckPermissionUseCase {
    /**
     * Checks if a user has a specific permission.
     *
     * @param {CheckPermissionInput} input - The permission check data
     * @returns {ResultAsync<CheckPermissionOutput>} The permission check result
     */
    execute(input: CheckPermissionInput): ResultAsync<CheckPermissionOutput>;
}
