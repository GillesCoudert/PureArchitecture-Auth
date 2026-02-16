import { Result, Success, generateFailure } from '@gilles-coudert/pure-trace';
import type { ValueObject } from '@gilles-coudert/pure-architecture';

/**
 * Token Value Object representing an authentication token.
 *
 * @class Token
 * @implements {ValueObject<string>}
 */
export class Token implements ValueObject<string> {
    private constructor(private readonly _value: string) {}

    /**
     * Creates a new Token instance from a string value.
     *
     * @param {string} value - The token value to create
     * @returns {Result<Token>} A Result containing the Token instance or an error
     */
    public static create(value: string): Result<Token> {
        if (!value || value.trim().length === 0) {
            return generateFailure({
                type: 'processError',
                code: 'invalidToken',
            });
        }

        return new Success(new Token(value));
    }

    /**
     * Gets the token value.
     *
     * @returns {string} The token
     */
    public getValue(): string {
        return this._value;
    }
}
