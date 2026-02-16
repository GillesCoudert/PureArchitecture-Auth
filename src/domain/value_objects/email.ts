import { Result, Success, generateFailure } from '@gilles-coudert/pure-trace';
import type { ValueObject } from '@gilles-coudert/pure-architecture';
import { z } from 'zod';

/**
 * Email Value Object representing a valid email address.
 *
 * @class Email
 * @implements {ValueObject<string>}
 */
export class Email implements ValueObject<string> {
    private static readonly emailSchema = z.string().email();

    private constructor(private readonly _value: string) {}

    /**
     * Creates a new Email instance from a string value.
     *
     * @param {string} value - The email address to validate and create
     * @returns {Result<Email>} A Result containing the Email instance or an error
     */
    public static create(value: string): Result<Email> {
        const validationResult = this.emailSchema.safeParse(value);

        if (!validationResult.success) {
            return generateFailure({
                type: 'processError',
                code: 'invalidEmail',
            });
        }

        return new Success(new Email(value.toLowerCase().trim()));
    }

    /**
     * Gets the email address value.
     *
     * @returns {string} The email address
     */
    public getValue(): string {
        return this._value;
    }
}
