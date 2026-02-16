import { ResultAsync } from '@gilles-coudert/pure-trace';
import { Email } from '../domain/value_objects/email';
import { Password } from '../domain/value_objects/password';
import { Token } from '../domain/value_objects/token';
import { UserId } from '../domain/value_objects/user_id';

/**
 * User information from the authentication provider.
 */
export interface UserInfo {
    userId: UserId;
    email: Email;
    isEmailVerified: boolean;
    metadata?: Record<string, unknown>;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Authentication result containing tokens and user information.
 */
export interface AuthenticationResult {
    userId: UserId;
    email: Email;
    accessToken: Token;
    refreshToken?: Token;
    expiresAt: Date;
    isEmailVerified: boolean;
    metadata?: Record<string, unknown>;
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
     * @param {Email} email - The user email
     * @param {Password} password - The user password
     * @returns {ResultAsync<AuthenticationResult>} The authentication result
     */
    signIn(email: Email, password: Password): ResultAsync<AuthenticationResult>;

    /**
     * Registers a new user with email and password.
     *
     * @param {Email} email - The user email
     * @param {Password} password - The user password
     * @param {Record<string, unknown>} [metadata] - Optional user metadata
     * @returns {ResultAsync<AuthenticationResult>} The authentication result
     */
    signUp(
        email: Email,
        password: Password,
        metadata?: Record<string, unknown>,
    ): ResultAsync<AuthenticationResult>;

    /**
     * Signs out a user and invalidates their session.
     *
     * @param {Token} accessToken - The access token to invalidate
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    signOut(accessToken: Token): ResultAsync<void>;

    /**
     * Refreshes an access token using a refresh token.
     *
     * @param {Token} refreshToken - The refresh token
     * @returns {ResultAsync<AuthenticationResult>} The new authentication result
     */
    refreshSession(refreshToken: Token): ResultAsync<AuthenticationResult>;

    /**
     * Validates an access token.
     *
     * @param {Token} accessToken - The access token to validate
     * @returns {ResultAsync<UserInfo>} The user information if the token is valid
     */
    validateAccessToken(accessToken: Token): ResultAsync<UserInfo>;

    /**
     * Sends a password reset email.
     *
     * @param {Email} email - The user email
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    requestPasswordReset(email: Email): ResultAsync<void>;

    /**
     * Resets a user's password using a reset token.
     *
     * @param {Token} resetToken - The password reset token
     * @param {Password} newPassword - The new password
     * @returns {ResultAsync<void>} A ResultAsync indicating success or failure
     */
    resetPassword(resetToken: Token, newPassword: Password): ResultAsync<void>;

    /**
     * Verifies a user's email using a verification token.
     *
     * @param {Token} verificationToken - The email verification token
     * @returns {ResultAsync<UserInfo>} The user information if verification is successful
     */
    verifyEmail(verificationToken: Token): ResultAsync<UserInfo>;
}
