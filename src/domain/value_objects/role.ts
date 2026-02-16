import { Result, Success, generateFailure } from '@gilles-coudert/pure-trace';
import type { ValueObject } from '@gilles-coudert/pure-architecture';

/**
 * Role Value Object representing a user role in the system.
 *
 * @class Role
 * @implements {ValueObject<string>}
 */
export class Role implements ValueObject<string> {
    private constructor(private readonly _value: string) {}

    /**
     * Creates a new Role instance from a string value.
     *
     * @param {string} value - The role name to validate and create
     * @returns {Result<Role>} A Result containing the Role instance or an error
     */
    public static create(value: string): Result<Role> {
        if (!value || value.trim().length === 0) {
            return generateFailure({
                type: 'processError',
                code: 'invalidRole',
            });
        }

        //>
        //> > fr: Normalisation du nom de rôle en minuscules.
        //> > en: Normalizing role name to lowercase.
        //>
        const normalizedValue = value.trim().toLowerCase();

        return new Success(new Role(normalizedValue));
    }

    /**
     * Gets the role value.
     *
     * @returns {string} The role name
     */
    public getValue(): string {
        return this._value;
    }

    /**
     * Checks if this role equals another role.
     *
     * @param {Role} other - The role to compare with
     * @returns {boolean} True if roles are equal
     */
    public equals(other: Role): boolean {
        return this._value === other._value;
    }
}
