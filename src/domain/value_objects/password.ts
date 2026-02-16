import { Result, Success, generateFailure } from '@gilles-coudert/pure-trace';
import type { ValueObject } from '@gilles-coudert/pure-architecture';

/**
 * Password Value Object representing a password.
 *
 * @class Password
 * @implements {ValueObject<string>}
 */
export class Password implements ValueObject<string> {
    private static readonly MIN_LENGTH = 8;
    private static readonly MAX_LENGTH = 128;

    private constructor(private readonly _value: string) {}

    /**
     * Creates a new Password instance from a string value.
     * The password must be between 8 and 128 characters.
     *
     * @param {string} value - The password to validate and create
     * @returns {Result<Password>} A Result containing the Password instance or an error
     */
    public static create(value: string): Result<Password> {
        if (value.length < this.MIN_LENGTH) {
            return generateFailure({
                type: 'processError',
                code: 'passwordTooShort',
            });
        }

        if (value.length > this.MAX_LENGTH) {
            return generateFailure({
                type: 'processError',
                code: 'passwordTooLong',
            });
        }

        return new Success(new Password(value));
    }

    /**
     * Gets the password value.
     *
     * @returns {string} The password
     */
    public getValue(): string {
        return this._value;
    }
}
