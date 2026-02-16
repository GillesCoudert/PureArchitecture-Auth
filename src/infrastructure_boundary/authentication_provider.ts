import { ResultAsync } from '@gilles-coudert/pure-trace';

/**
 * User information from the authentication provider.
 */
export interface UserInfo {
    userId: string;
    email: string;
    isEmailVerified: boolean;
    roles: string[];
    permissions: string[];
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Authentication result containing tokens and user information.
 */
export interface AuthenticationResult {
    userId: string;
    email: string;
    accessToken: string;
    refreshToken?: string;
    expiresAt: Date;
    isEmailVerified: boolean;
    roles: string[];
    permissions: string[];
}

/**
 * Interface for authentication provider operations.
 * This is the main interface that external authentication services (Supabase, Auth0, etc.)
 * or internal authentication systems should implement.
 *
 * @interface AuthenticationProvider
 */
export interface AuthenticationProvider {
    /**
     * Authenticates a user with email and password.
     *
     * @param {string} email - The user email
     * @param {string} password - The user password
     * @returns {ResultAsync<AuthenticationResult>} The authentication result
     */
    signIn(email: string, password: string): ResultAsync<AuthenticationResult>;

    /**
     * Registers a new user with email and password.
     *
     * @param {string} email - User email
     * @param {string} password - User password
     * @returns {ResultAsync<AuthenticationResult>} A ResultAsync containing authentication data or an error
     */
    signUp(email: string, password: string): ResultAsync<AuthenticationResult>;

    /**
     * Signs out a user and invalidates their session.
     *
     * @param {string} accessToken - The access token to invalidate
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    signOut(accessToken: string): ResultAsync<void>;

    /**
     * Refreshes an access token using a refresh token.
     *
     * @param {string} refreshToken - The refresh token
     * @returns {ResultAsync<AuthenticationResult>} The new authentication result
     */
    refreshSession(refreshToken: string): ResultAsync<AuthenticationResult>;

    /**
     * Validates an access token.
     *
     * @param {string} accessToken - The access token to validate
     * @returns {ResultAsync<UserInfo>} The user information if the token is valid
     */
    validateAccessToken(accessToken: string): ResultAsync<UserInfo>;

    /**
     * Sends a password reset email.
     *
     * @param {string} email - The user email
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    requestPasswordReset(email: string): ResultAsync<void>;

    /**
     * Resets a user's password using a reset token.
     *
     * @param {string} resetToken - The password reset token
     * @param {string} newPassword - The new password
    /**
     * Resets a user's password using a reset token.
     *
     * @param {string} resetToken - The password reset token
     * @param {string} newPassword - The new password
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    resetPassword(resetToken: string, newPassword: string): ResultAsync<void>;

    /**
     * Verifies a user's email using a verification token.
     *
     * @param {string} verificationToken - The email verification token
     * @returns {ResultAsync<UserInfo>} The user information if verification is successful
     */
    verifyEmail(verificationToken: string): ResultAsync<UserInfo>;

    /**
     * Gets the roles for a specific user.
     *
     * @param {string} userId - The user ID
     * @returns {ResultAsync<string[]>} The list of role names
     */
    getUserRoles(userId: string): ResultAsync<string[]>;

    /**
     * Gets the permissions for a specific user.
     *
     * @param {string} userId - The user ID
     * @returns {ResultAsync<string[]>} The list of permissions
     */
    getUserPermissions(userId: string): ResultAsync<string[]>;

    /**
     * Assigns a role to a user.
     *
     * @param {string} userId - The user ID
     * @param {string} role - The role name to assign
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    assignRole(userId: string, role: string): ResultAsync<void>;

    /**
     * Removes a role from a user.
     *
     * @param {string} userId - The user ID
     * @param {string} role - The role name to remove
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    removeRole(userId: string, role: string): ResultAsync<void>;

    /**
     * Assigns a permission to a user.
     *
     * @param {string} userId - The user ID
     * @param {string} permission - The permission to assign (format: resource:action)
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    assignPermission(userId: string, permission: string): ResultAsync<void>;

    /**
     * Removes a permission from a user.
     *
     * @param {string} userId - The user ID
     * @param {string} permission - The permission to remove
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    removePermission(userId: string, permission: string): ResultAsync<void>;
}
