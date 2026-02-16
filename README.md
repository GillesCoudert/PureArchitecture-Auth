# PureArchitecture-Auth

A generic authentication layer for PureArchitecture that supports both internal authentication systems and external identity providers (Supabase, Auth0, etc.).

## Features

- **Clean Architecture**: Follows Clean Architecture principles with clear separation between Domain, Application, and Infrastructure layers
- **Provider Agnostic**: Works with any identity provider by implementing the provider interfaces
- **Type-Safe**: Built with TypeScript with full type safety
- **Functional Programming**: Uses Result and ResultAsync from PureTrace for error handling
- **DDD Patterns**: Implements Domain-Driven Design patterns with Entities and Value Objects

## Architecture

### Domain Layer

- **Value Objects**: `Email`, `Password`, `Token`, `UserId`
- **Entities**: `User`, `Session`

### Infrastructure Boundary

Interfaces that providers must implement:

- `IAuthenticationProvider`: Main authentication interface
- `IUserRepository`: User storage interface
- `ISessionRepository`: Session storage interface
- `ITokenProvider`: Token generation and validation
- `IPasswordHasher`: Password hashing utilities

### Application Boundary

Use case interfaces:

- `IAuthenticateUserUseCase`
- `IRegisterUserUseCase`
- `ILogoutUserUseCase`
- `IRefreshSessionUseCase`
- `IValidateSessionUseCase`
- `IRequestPasswordResetUseCase`
- `IResetPasswordUseCase`
- `IVerifyEmailUseCase`

### Application Layer

Ready-to-use implementations:

- `AuthenticateUserUseCase`
- `RegisterUserUseCase`
- `LogoutUserUseCase`
- `RefreshSessionUseCase`
- `ValidateSessionUseCase`
- `RequestPasswordResetUseCase`
- `ResetPasswordUseCase`
- `VerifyEmailUseCase`

## Installation

```bash
npm install @gilles-coudert/pure-architecture-auth
```

## Usage

### 1. Implement Provider Interfaces

First, implement the required infrastructure interfaces for your chosen identity provider:

```typescript
import {
    IAuthenticationProvider,
    IUserRepository,
    ISessionRepository,
    AuthenticationResult,
    Email,
    Password,
    Token,
    UserId,
} from '@gilles-coudert/pure-architecture-auth';
import { ResultAsync } from '@gilles-coudert/pure-trace';

class SupabaseAuthProvider implements IAuthenticationProvider {
    async signIn(
        email: Email,
        password: Password,
    ): ResultAsync<AuthenticationResult> {
        // Implement Supabase sign in
    }

    async signUp(
        email: Email,
        password: Password,
        metadata?: Record<string, unknown>,
    ): ResultAsync<AuthenticationResult> {
        // Implement Supabase sign up
    }

    // ... implement other methods
}

class SupabaseUserRepository implements IUserRepository {
    // Implement user repository methods
}
```

### 2. Instantiate Use Cases

```typescript
import {
    AuthenticateUserUseCase,
    RegisterUserUseCase,
    ValidateSessionUseCase,
} from '@gilles-coudert/pure-architecture-auth';

const authProvider = new SupabaseAuthProvider();
const userRepository = new SupabaseUserRepository();

const authenticateUseCase = new AuthenticateUserUseCase(
    authProvider,
    userRepository,
);
const registerUseCase = new RegisterUserUseCase(authProvider, userRepository);
const validateUseCase = new ValidateSessionUseCase(
    authProvider,
    userRepository,
);
```

### 3. Use the Use Cases

```typescript
// Register a new user
const registerResult = await registerUseCase.execute({
    email: 'user@example.com',
    password: 'SecurePassword123',
    metadata: { displayName: 'John Doe' },
});

if (registerResult.isSuccess()) {
    const authResponse = registerResult.getValue();
    console.log('User registered:', authResponse.userId);
    console.log('Access token:', authResponse.accessToken);
}

// Authenticate user
const authResult = await authenticateUseCase.execute({
    email: 'user@example.com',
    password: 'SecurePassword123',
});

if (authResult.isSuccess()) {
    const authResponse = authResult.getValue();
    console.log('User authenticated:', authResponse.userId);
}

// Validate session
const validateResult = await validateUseCase.execute({
    accessToken: 'user-access-token',
});

if (validateResult.isSuccess()) {
    const user = validateResult.getValue();
    console.log('Session valid for user:', user.email);
}
```

## Supported Identity Providers

This library is designed to work with any identity provider. You just need to implement the infrastructure interfaces:

- **Supabase**: Implement using `@supabase/supabase-js`
- **Auth0**: Implement using `auth0` SDK
- **Internal System**: Implement with your own database and hashing logic
- **Firebase Auth**: Implement using Firebase SDK
- **Cognito**: Implement using AWS SDK

## Error Handling

All use cases return `ResultAsync` from PureTrace, allowing for functional error handling:

```typescript
const result = await authenticateUseCase.execute(credentials);

result
    .ifSuccess((authResponse) => {
        console.log('Success:', authResponse);
    })
    .ifFailure((error) => {
        console.error('Error:', error);
    });
```

## License

MPL-2.0
