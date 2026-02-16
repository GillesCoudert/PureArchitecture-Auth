import { ResultAsync, Failure } from '@gilles-coudert/pure-trace';
import {
    CheckPermissionUseCase as CheckPermissionUseCaseInterface,
    CheckPermissionInput,
    CheckPermissionOutput,
} from '../../application_boundary/check_permission';
import { AuthenticationProvider } from '../../infrastructure_boundary/authentication_provider';
import { User } from '../../domain/entities/user';
import { Permission } from '../../domain/value_objects/permission';
import { Role } from '../../domain/value_objects/role';

/**
 * Use case for checking if a user has a specific permission.
 *
 * @class CheckPermissionUseCase
 * @implements {CheckPermissionUseCaseInterface}
 */
export class CheckPermissionUseCase implements CheckPermissionUseCaseInterface {
    constructor(
        private readonly authenticationProvider: AuthenticationProvider,
    ) {}

    /**
     * Executes the check permission use case.
     *
     * @param {CheckPermissionInput} input - The permission check data
     * @returns {ResultAsync<CheckPermissionOutput>} The permission check result
     */
    public execute(
        input: CheckPermissionInput,
    ): ResultAsync<CheckPermissionOutput> {
        return this.authenticationProvider
            .getUserRoles(input.userId)
            .chainSuccess((roleStrings) => {
                return this.authenticationProvider
                    .getUserPermissions(input.userId)
                    .chainSuccess((permissionStrings) => {
                        //>
                        //> > fr: Conversion des rôles et permissions en Value Objects.
                        //> > en: Converting roles and permissions to Value Objects.
                        //>
                        const roles: Role[] = [];
                        for (const roleString of roleStrings) {
                            const roleResult = Role.create(roleString);
                            if (roleResult instanceof Failure) {
                                return ResultAsync.liftResult(roleResult);
                            }
                            roles.push(roleResult.value);
                        }

                        const permissions: Permission[] = [];
                        for (const permString of permissionStrings) {
                            const permResult = Permission.create(permString);
                            if (permResult instanceof Failure) {
                                return ResultAsync.liftResult(permResult);
                            }
                            permissions.push(permResult.value);
                        }

                        //>
                        //> > fr: Création de l'entité User pour vérifier la permission.
                        //> > en: Creating User entity to check the permission.
                        //>
                        const userResult = User.create({
                            id: input.userId,
                            email: '',
                            isEmailVerified: false,
                            roles,
                            permissions,
                            createdAt: new Date(),
                            updatedAt: new Date(),
                        });

                        if (userResult instanceof Failure) {
                            return ResultAsync.liftResult(userResult);
                        }

                        const user = userResult.value;

                        //>
                        //> > fr: Vérification de la permission demandée.
                        //> > en: Checking the requested permission.
                        //>
                        const permissionToCheckResult = Permission.create(
                            input.permission,
                        );
                        if (permissionToCheckResult instanceof Failure) {
                            return ResultAsync.liftResult(
                                permissionToCheckResult,
                            );
                        }

                        const hasPermission = user.hasPermission(
                            permissionToCheckResult.value,
                        );

                        return ResultAsync.liftSuccess({
                            hasPermission,
                        });
                    });
            });
    }
}
