import { Result, Success, generateFailure } from '@gilles-coudert/pure-trace';
import type { ValueObject } from '@gilles-coudert/pure-architecture';

/**
 * Permission Value Object representing a specific permission in the system.
 * Follows the format: resource:action (e.g., "posts:create", "users:delete").
 *
 * @class Permission
 * @implements {ValueObject<string>}
 */
export class Permission implements ValueObject<string> {
    private static readonly PERMISSION_PATTERN = /^[a-z_]+:[a-z_]+$/;

    private constructor(
        private readonly _value: string,
        private readonly _resource: string,
        private readonly _action: string,
    ) {}

    /**
     * Creates a new Permission instance from a string value.
     *
     * @param {string} value - The permission string (format: resource:action)
     * @returns {Result<Permission>} A Result containing the Permission instance or an error
     */
    public static create(value: string): Result<Permission> {
        if (!value || value.trim().length === 0) {
            return generateFailure({
                type: 'processError',
                code: 'invalidPermission',
            });
        }

        const normalizedValue = value.trim().toLowerCase();

        if (!this.PERMISSION_PATTERN.test(normalizedValue)) {
            return generateFailure({
                type: 'processError',
                code: 'invalidPermissionFormat',
            });
        }

        const [resource, action] = normalizedValue.split(':');

        return new Success(new Permission(normalizedValue, resource, action));
    }

    /**
     * Gets the full permission value.
     *
     * @returns {string} The permission string (resource:action)
     */
    public getValue(): string {
        return this._value;
    }

    /**
     * Gets the resource part of the permission.
     *
     * @returns {string} The resource name
     */
    public getResource(): string {
        return this._resource;
    }

    /**
     * Gets the action part of the permission.
     *
     * @returns {string} The action name
     */
    public getAction(): string {
        return this._action;
    }

    /**
     * Checks if this permission equals another permission.
     *
     * @param {Permission} other - The permission to compare with
     * @returns {boolean} True if permissions are equal
     */
    public equals(other: Permission): boolean {
        return this._value === other._value;
    }

    /**
     * Checks if this permission matches a wildcard permission.
     * Examples: "posts:*" matches "posts:create", "*:delete" matches "users:delete"
     *
     * @param {Permission} wildcard - The wildcard permission to check against
     * @returns {boolean} True if this permission matches the wildcard
     */
    public matchesWildcard(wildcard: Permission): boolean {
        if (wildcard._resource === '*') {
            return (
                wildcard._action === '*' || wildcard._action === this._action
            );
        }

        if (wildcard._action === '*') {
            return wildcard._resource === this._resource;
        }

        return this.equals(wildcard);
    }
}
