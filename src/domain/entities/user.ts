import { Result, Success, generateFailure } from '@gilles-coudert/pure-trace';
import type { UpdatableEntity } from '@gilles-coudert/pure-architecture-entities/lib/domain/updatable_entity';
import { Email } from '../value_objects/email';
import { UserId } from '../value_objects/user_id';

/**
 * User entity properties.
 */
export interface UserProps {
    id: UserId;
    email: Email;
    isEmailVerified: boolean;
    metadata?: Record<string, unknown>;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * User entity representing an authenticated user in the system.
 *
 * @class User
 * @implements {UpdatableEntity<string>}
 */
export class User implements UpdatableEntity<string> {
    public readonly id: string;
    public readonly createdAt: Date;
    public updatedAt: Date;

    private constructor(
        private readonly userId: UserId,
        private readonly email: Email,
        private isEmailVerifiedValue: boolean,
        private metadataValue: Record<string, unknown> | undefined,
        createdAt: Date,
        updatedAt: Date,
    ) {
        this.id = userId.getValue();
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    /**
     * Creates a new User instance.
     *
     * @param {UserProps} props - The user properties
     * @returns {Result<User>} A Result containing the User instance or an error
     */
    public static create(props: UserProps): Result<User> {
        if (!props.id) {
            return generateFailure({
                type: 'processError',
                code: 'missingUserId',
            });
        }

        if (!props.email) {
            return generateFailure({
                type: 'processError',
                code: 'missingEmail',
            });
        }

        return new Success(
            new User(
                props.id,
                props.email,
                props.isEmailVerified,
                props.metadata,
                props.createdAt,
                props.updatedAt,
            ),
        );
    }

    /**
     * Gets the user ID.
     *
     * @returns {UserId} The user ID
     */
    public getId(): UserId {
        return this.userId;
    }

    /**
     * Gets the user email.
     *
     * @returns {Email} The email
     */
    public getEmail(): Email {
        return this.email;
    }

    /**
     * Checks if the email is verified.
     *
     * @returns {boolean} True if email is verified
     */
    public isEmailVerified(): boolean {
        return this.isEmailVerifiedValue;
    }

    /**
     * Gets the user metadata.
     *
     * @returns {Record<string, unknown> | undefined} The metadata
     */
    public getMetadata(): Record<string, unknown> | undefined {
        return this.metadataValue;
    }

    /**
     * Gets the creation date.
     *
     * @returns {Date} The creation date
     */
    public getCreatedAt(): Date {
        return this.createdAt;
    }

    /**
     * Gets the last update date.
     *
     * @returns {Date} The last update date
     */
    public getUpdatedAt(): Date {
        return this.updatedAt;
    }

    /**
     * Verifies the user email.
     *
     * @returns {Result<void>} A Result indicating success or failure
     */
    public verifyEmail(): Result<void> {
        this.isEmailVerifiedValue = true;
        this.updatedAt = new Date();
        return new Success(undefined);
    }

    /**
     * Updates the user metadata.
     *
     * @param {Record<string, unknown>} metadata - The new metadata
     * @returns {Result<void>} A Result indicating success or failure
     */
    public updateMetadata(metadata: Record<string, unknown>): Result<void> {
        this.metadataValue = { ...this.metadataValue, ...metadata };
        this.updatedAt = new Date();
        return new Success(undefined);
    }
}
