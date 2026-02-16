//>──────────────────────────────────────────────────────────────────────────────<
//> fr: Core - Base Classes                                                      <
//>──────────────────────────────────────────────────────────────────────────────<
//>────────────────────────────────────────────────────────────────────────<
//> en: Core - Base Classes                                                 <
//>────────────────────────────────────────────────────────────────────────<
export type { Result } from '@gilles-coudert/pure-trace';
export { ResultAsync, Success, Failure } from '@gilles-coudert/pure-trace';
export type { Error as PureError } from '@gilles-coudert/pure-trace';

//>──────────────────────────────────────────────────────────────────────────────<
//> fr: Domain Layer - Value Objects                                            <
//>──────────────────────────────────────────────────────────────────────────────<
//>────────────────────────────────────────────────────────────────────────<
//> en: Domain Layer - Value Objects                                        <
//>────────────────────────────────────────────────────────────────────────<
export { Role } from './domain/value_objects/role';
export { Permission } from './domain/value_objects/permission';

//>──────────────────────────────────────────────────────────────────────────────<
//> fr: Domain Layer - Entities                                                  <
//>──────────────────────────────────────────────────────────────────────────────<
//>────────────────────────────────────────────────────────────────────────<
//> en: Domain Layer - Entities                                             <
//>────────────────────────────────────────────────────────────────────────<
export { User, type UserProperties } from './domain/entities/user';

//>──────────────────────────────────────────────────────────────────────────────<
//> fr: Infrastructure Boundary - Interfaces                                     <
//>──────────────────────────────────────────────────────────────────────────────<
//>────────────────────────────────────────────────────────────────────────<
//> en: Infrastructure Boundary - Interfaces                                <
//>────────────────────────────────────────────────────────────────────────<
export {
    type AuthenticationProvider,
    type AuthenticationResult,
    type UserInfo,
} from './infrastructure_boundary/authentication_provider';

//>──────────────────────────────────────────────────────────────────────────────<
//> fr: Application Layer - DTOs                                                 <
//>──────────────────────────────────────────────────────────────────────────────<
//>────────────────────────────────────────────────────────────────────────<
//> en: Application Layer - DTOs                                            <
//>────────────────────────────────────────────────────────────────────────<

//>──────────────────────────────────────────────────────────────────────────────<
//> fr: Application Boundary - Use Case Interfaces                               <
//>──────────────────────────────────────────────────────────────────────────────<
//>────────────────────────────────────────────────────────────────────────<
//> en: Application Boundary - Use Case Interfaces                          <
//>────────────────────────────────────────────────────────────────────────<
export { type AuthenticateUserUseCase } from './application_boundary/authenticate_user';
export { type RegisterUserUseCase } from './application_boundary/register_user';
export { type LogoutUserUseCase } from './application_boundary/logout_user';
export { type RefreshSessionUseCase } from './application_boundary/refresh_session';
export { type ValidateSessionUseCase } from './application_boundary/validate_session';
export { type RequestPasswordResetUseCase } from './application_boundary/request_password_reset';
export { type ResetPasswordUseCase } from './application_boundary/reset_password';
export { type VerifyEmailUseCase } from './application_boundary/verify_email';
export { type AssignRoleUseCase } from './application_boundary/assign_role';
export { type RemoveRoleUseCase } from './application_boundary/remove_role';
export { type AssignPermissionUseCase } from './application_boundary/assign_permission';
export { type RemovePermissionUseCase } from './application_boundary/remove_permission';
export { type CheckPermissionUseCase } from './application_boundary/check_permission';

//>──────────────────────────────────────────────────────────────────────────────<
//> fr: Application Layer - Use Case Implementations                             <
//>──────────────────────────────────────────────────────────────────────────────<
//>────────────────────────────────────────────────────────────────────────<
//> en: Application Layer - Use Case Implementations                        <
//>────────────────────────────────────────────────────────────────────────<
export { AuthenticateUserUseCase as AuthenticateUserUseCaseImpl } from './application/use_cases/authenticate_user';
export { RegisterUserUseCase as RegisterUserUseCaseImpl } from './application/use_cases/register_user';
export { LogoutUserUseCase as LogoutUserUseCaseImpl } from './application/use_cases/logout_user';
export { RefreshSessionUseCase as RefreshSessionUseCaseImpl } from './application/use_cases/refresh_session';
export { ValidateSessionUseCase as ValidateSessionUseCaseImpl } from './application/use_cases/validate_session';
export { RequestPasswordResetUseCase as RequestPasswordResetUseCaseImpl } from './application/use_cases/request_password_reset';
export { ResetPasswordUseCase as ResetPasswordUseCaseImpl } from './application/use_cases/reset_password';
export { VerifyEmailUseCase as VerifyEmailUseCaseImpl } from './application/use_cases/verify_email';
export { AssignRoleUseCase as AssignRoleUseCaseImpl } from './application/use_cases/assign_role';
export { RemoveRoleUseCase as RemoveRoleUseCaseImpl } from './application/use_cases/remove_role';
export { AssignPermissionUseCase as AssignPermissionUseCaseImpl } from './application/use_cases/assign_permission';
export { RemovePermissionUseCase as RemovePermissionUseCaseImpl } from './application/use_cases/remove_permission';
export { CheckPermissionUseCase as CheckPermissionUseCaseImpl } from './application/use_cases/check_permission';
