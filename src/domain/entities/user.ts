import { Result, Success, generateFailure } from '@gilles-coudert/pure-trace';
import type { Entity } from '@gilles-coudert/pure-architecture';
import { Role } from '../value_objects/role';
import { Permission } from '../value_objects/permission';

/**
 * User entity properties.
 */
export interface UserProperties {
    id: string;
    email: string;
    isEmailVerified: boolean;
    roles: Role[];
    permissions: Permission[];
    createdAt: Date;
    updatedAt: Date;
}

/**
 * User entity representing an authenticated user with roles and permissions.
 *
 * @class User
 * @implements {Entity<string>}
 */
export class User implements Entity<string> {
    public readonly id: string;
    public readonly createdAt: Date;
    public updatedAt: Date;

    private constructor(
        id: string,
        private readonly email: string,
        private emailVerified: boolean,
        private roles: Role[],
        private permissions: Permission[],
        createdAt: Date,
        updatedAt: Date,
    ) {
        this.id = id;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    /**
     * Creates a new User instance.
     *
     * @param {UserProperties} properties - The user properties
     * @returns {Result<User>} A Result containing the User instance or an error
     */
    public static create(properties: UserProperties): Result<User> {
        if (!properties.id || properties.id.trim().length === 0) {
            return generateFailure({
                type: 'processError',
                code: 'missingUserId',
            });
        }

        if (!properties.email || properties.email.trim().length === 0) {
            return generateFailure({
                type: 'processError',
                code: 'missingEmail',
            });
        }

        return new Success(
            new User(
                properties.id,
                properties.email,
                properties.isEmailVerified,
                properties.roles || [],
                properties.permissions || [],
                properties.createdAt,
                properties.updatedAt,
            ),
        );
    }

    /**
     * Gets the user email.
     *
     * @returns {string} The email
     */
    public getEmail(): string {
        return this.email;
    }

    /**
     * Checks if the email is verified.
     *
     * @returns {boolean} True if email is verified
     */
    public isEmailVerified(): boolean {
        return this.emailVerified;
    }

    /**
     * Gets the user roles.
     *
     * @returns {Role[]} The roles
     */
    public getRoles(): Role[] {
        return [...this.roles];
    }

    /**
     * Gets the user permissions.
     *
     * @returns {Permission[]} The permissions
     */
    public getPermissions(): Permission[] {
        return [...this.permissions];
    }

    /**
     * Checks if the user has a specific role.
     *
     * @param {Role} role - The role to check
     * @returns {boolean} True if the user has the role
     */
    public hasRole(role: Role): boolean {
        return this.roles.some((r) => r.equals(role));
    }

    /**
     * Checks if the user has a specific permission.
     * Supports wildcard permissions.
     *
     * @param {Permission} permission - The permission to check
     * @returns {boolean} True if the user has the permission
     */
    public hasPermission(permission: Permission): boolean {
        return this.permissions.some(
            (p) => p.equals(permission) || permission.matchesWildcard(p),
        );
    }

    /**
     * Checks if the user has any of the specified roles.
     *
     * @param {Role[]} roles - The roles to check
     * @returns {boolean} True if the user has at least one of the roles
     */
    public hasAnyRole(roles: Role[]): boolean {
        return roles.some((role) => this.hasRole(role));
    }

    /**
     * Checks if the user has all of the specified roles.
     *
     * @param {Role[]} roles - The roles to check
     * @returns {boolean} True if the user has all of the roles
     */
    public hasAllRoles(roles: Role[]): boolean {
        return roles.every((role) => this.hasRole(role));
    }

    /**
     * Checks if the user has any of the specified permissions.
     *
     * @param {Permission[]} permissions - The permissions to check
     * @returns {boolean} True if the user has at least one of the permissions
     */
    public hasAnyPermission(permissions: Permission[]): boolean {
        return permissions.some((permission) => this.hasPermission(permission));
    }

    /**
     * Checks if the user has all of the specified permissions.
     *
     * @param {Permission[]} permissions - The permissions to check
     * @returns {boolean} True if the user has all of the permissions
     */
    public hasAllPermissions(permissions: Permission[]): boolean {
        return permissions.every((permission) =>
            this.hasPermission(permission),
        );
    }

    /**
     * Adds a role to the user.
     *
     * @param {Role} role - The role to add
     * @returns {Result<void>} A Result indicating success or failure
     */
    public addRole(role: Role): Result<void> {
        if (this.hasRole(role)) {
            return generateFailure({
                type: 'processError',
                code: 'roleAlreadyExists',
            });
        }

        this.roles.push(role);
        this.updatedAt = new Date();
        return new Success(undefined);
    }

    /**
     * Removes a role from the user.
     *
     * @param {Role} role - The role to remove
     * @returns {Result<void>} A Result indicating success or failure
     */
    public removeRole(role: Role): Result<void> {
        if (!this.hasRole(role)) {
            return generateFailure({
                type: 'processError',
                code: 'roleNotFound',
            });
        }

        this.roles = this.roles.filter((r) => !r.equals(role));
        this.updatedAt = new Date();
        return new Success(undefined);
    }

    /**
     * Adds a permission to the user.
     *
     * @param {Permission} permission - The permission to add
     * @returns {Result<void>} A Result indicating success or failure
     */
    public addPermission(permission: Permission): Result<void> {
        if (this.hasPermission(permission)) {
            return generateFailure({
                type: 'processError',
                code: 'permissionAlreadyExists',
            });
        }

        this.permissions.push(permission);
        this.updatedAt = new Date();
        return new Success(undefined);
    }

    /**
     * Removes a permission from the user.
     *
     * @param {Permission} permission - The permission to remove
     * @returns {Result<void>} A Result indicating success or failure
     */
    public removePermission(permission: Permission): Result<void> {
        if (!this.hasPermission(permission)) {
            return generateFailure({
                type: 'processError',
                code: 'permissionNotFound',
            });
        }

        this.permissions = this.permissions.filter(
            (p) => !p.equals(permission),
        );
        this.updatedAt = new Date();
        return new Success(undefined);
    }

    /**
     * Verifies the user email.
     *
     * @returns {Result<void>} A Result indicating success or failure
     */
    public verifyEmail(): Result<void> {
        this.emailVerified = true;
        this.updatedAt = new Date();
        return new Success(undefined);
    }
}
