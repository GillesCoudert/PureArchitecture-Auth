# PureArchitecture-Auth

A Clean Architecture authentication library for **Node.js backends** with built-in **Role-Based Access Control (RBAC)** and permission management. Provider-agnostic design supports Supabase, Auth0, or any external identity provider.

[![License: MPL 2.0](https://img.shields.io/badge/License-MPL%202.0-brightgreen.svg)](https://opensource.org/licenses/MPL-2.0)

## ✨ Features

- 🏗️ **Clean Architecture**: Clear separation of concerns (Domain, Application, Infrastructure)
- 🔐 **Complete Auth Flows**: Register, login, logout, token refresh, password reset, email verification
- 👥 **RBAC Built-in**: Role and permission management with granular access control
- 🔄 **Provider Agnostic**: Works with Supabase, Auth0, or any custom provider
- 📦 **Type-Safe**: Full TypeScript support with strong typing
- ⚡ **Functional Error Handling**: Uses `Result` and `ResultAsync` (no exceptions thrown)
- 🎯 **DDD Patterns**: Entities, Value Objects, and Domain Logic
- 🧪 **100% Tested**: Gherkin feature tests included

## 🎯 Who Should Use This?

### ✅ Perfect For:

- **Backend Node.js applications** (Express, NestJS, Fastify, etc.)
- Projects needing **provider abstraction** (easy switching between auth services)
- Applications with **role/permission requirements**
- Teams following **Clean Architecture** or **DDD** principles

### ❌ Not For:

- Pure frontend apps (use provider SDKs directly: `@supabase/supabase-js`, `@auth0/auth0-react`)
- Applications that don't need auth abstraction

## 📚 Documentation

📖 **[Complete Architecture & Flow Documentation →](./ARCHITECTURE.md)**

The ARCHITECTURE.md file contains:

- Detailed flow diagrams for all authentication scenarios
- Role & permission management guide
- Step-by-step implementation examples
- Supabase provider implementation
- Database schema examples
- Error handling patterns

## 🚀 Quick Start

### Installation

```bash
npm install @gilles-coudert/pure-architecture-auth
```

### Basic Setup

**1. Implement the AuthenticationProvider interface:**

```typescript
import { AuthenticationProvider } from '@gilles-coudert/pure-architecture-auth';

// Example with Supabase
class SupabaseAuthProvider implements AuthenticationProvider {
    // Implement all interface methods
    // See ARCHITECTURE.md for complete example
}
```

**2. Initialize use cases:**

```typescript
import {
    AuthenticateUserUseCaseImpl,
    RegisterUserUseCaseImpl,
} from '@gilles-coudert/pure-architecture-auth';

const authProvider = new SupabaseAuthProvider();

const authService = {
    register: new RegisterUserUseCaseImpl(authProvider),
    authenticate: new AuthenticateUserUseCaseImpl(authProvider),
    // ... other use cases
};
```

**3. Use in your API routes:**

```typescript
app.post('/auth/register', async (req, res) => {
    const result = await authService.register.execute({
        email: req.body.email,
        password: req.body.password,
    });

    result.match({
        success: (output) =>
            res.json({
                userId: output.userId,
                accessToken: output.accessToken,
                roles: output.roles,
                permissions: output.permissions,
            }),
        failure: (error) => res.status(400).json({ error: error.code }),
    });
});
```

## 🎭 Role & Permission Example

```typescript
import { CheckPermissionUseCaseImpl } from '@gilles-coudert/pure-architecture-auth';

const checkPermissionUseCase = new CheckPermissionUseCaseImpl(authProvider);

// Middleware to check permissions
function requirePermission(permission: string) {
    return async (req, res, next) => {
        const result = await checkPermissionUseCase.execute({
            userId: req.user.userId,
            permission,
        });

        result.match({
            success: (output) => {
                if (output.hasPermission) {
                    next();
                } else {
                    res.status(403).json({ error: 'Forbidden' });
                }
            },
            failure: () =>
                res.status(500).json({ error: 'Permission check failed' }),
        });
    };
}

// Use in routes
app.post('/posts', requirePermission('posts:create'), createPost);
app.delete('/posts/:id', requirePermission('posts:delete'), deletePost);
```

### Permission Format

Permissions follow the `resource:action` format:

- `posts:create` - Can create posts
- `posts:read` - Can read posts
- `posts:*` - Can perform any action on posts (wildcard)
- `*:delete` - Can delete any resource

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│   Application Layer (Use Cases)        │  ← Your backend calls these
├─────────────────────────────────────────┤
│   Application Boundary (Interfaces)    │
├─────────────────────────────────────────┤
│   Domain Layer (Entities & VOs)        │  ← Business logic (roles/permissions)
├─────────────────────────────────────────┤
│   Infrastructure Boundary              │  ← AuthenticationProvider interface
├─────────────────────────────────────────┤
│   Infrastructure (External Services)   │  ← Supabase, Auth0, etc. (you implement)
└─────────────────────────────────────────┘
```

## 📦 Available Use Cases

### Authentication

- `AuthenticateUserUseCase` - Sign in with email/password
- `RegisterUserUseCase` - Create new user account
- `LogoutUserUseCase` - Sign out and invalidate session
- `ValidateSessionUseCase` - Verify access token
- `RefreshSessionUseCase` - Get new access token
- `VerifyEmailUseCase` - Confirm email address
- `RequestPasswordResetUseCase` - Send password reset email
- `ResetPasswordUseCase` - Update password with reset token

### Role & Permission Management

- `AssignRoleUseCase` - Assign role to user
- `RemoveRoleUseCase` - Remove role from user
- `AssignPermissionUseCase` - Assign permission to user
- `RemovePermissionUseCase` - Remove permission from user
- `CheckPermissionUseCase` - Check if user has permission

## 🧪 Testing

```bash
npm run test
```

The library includes comprehensive Gherkin feature tests covering:

- ✅ User registration and authentication
- ✅ Session management (validate, refresh)
- ✅ Email verification
- ✅ Password reset flows
- ✅ Role assignment and removal
- ✅ Permission management
- ✅ Permission checking with wildcards

## 🔧 Core Concepts

### Domain Layer

**Entities:**

- `User` - Contains business logic for roles/permissions checking

**Value Objects:**

- `Role` - Validated, immutable role representation
- `Permission` - Validated permission with resource:action format

### Functional Error Handling

All operations return `ResultAsync<T>`:

```typescript
const result = await useCase.execute(input);

result.match({
    success: (value) => {
        // Handle success case
    },
    failure: (error) => {
        // error.code: 'invalidCredentials', 'invalidToken', etc.
        // error.type: 'processError' | 'technicalIssue'
    },
});
```

## 🤝 Contributing

Contributions are welcome! Please ensure:

- Code compiles without errors (`npm run build`)
- ESLint passes (`npm run lint`)
- All tests pass (`npm run test`)
- Follow existing code style and conventions

## 📄 License

This project is licensed under the Mozilla Public License 2.0 - see the [LICENSE](LICENSE) file for details.

## 🙋 Support

- 📖 [Full Documentation](./ARCHITECTURE.md)
- 🐛 [Report Issues](https://github.com/GillesCoudert/PureArchitecture-Auth/issues)
- 💡 [Feature Requests](https://github.com/GillesCoudert/PureArchitecture-Auth/issues)

## 🔗 Related Projects

- [@gilles-coudert/pure-trace](https://www.npmjs.com/package/@gilles-coudert/pure-trace) - Functional error handling
- [@gilles-coudert/pure-architecture](https://www.npmjs.com/package/@gilles-coudert/pure-architecture) - Base architecture primitives
- [@gilles-coudert/pure-architecture-entities](https://www.npmjs.com/package/@gilles-coudert/pure-architecture-entities) - Entity base classes

---

Made with ❤️ following Clean Architecture and DDD principles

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
