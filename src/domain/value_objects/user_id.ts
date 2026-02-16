import { Result, Success, generateFailure } from '@gilles-coudert/pure-trace';
import type { ValueObject } from '@gilles-coudert/pure-architecture';

/**
 * UserId Value Object representing a unique user identifier.
 *
 * @class UserId
 * @implements {ValueObject<string>}
 */
export class UserId implements ValueObject<string> {
    private constructor(private readonly _value: string) {}

    /**
     * Creates a new UserId instance from a string value.
     *
     * @param {string} value - The user ID to validate and create
     * @returns {Result<UserId>} A Result containing the UserId instance or an error
     */
    public static create(value: string): Result<UserId> {
        if (!value || value.trim().length === 0) {
            return generateFailure({
                type: 'processError',
                code: 'invalidUserId',
            });
        }

        return new Success(new UserId(value));
    }

    /**
     * Gets the user ID value.
     *
     * @returns {string} The user ID
     */
    public getValue(): string {
        return this._value;
    }
}
