# PureArchitecture-Auth - Flows & Architecture

## Table of Contents

- [Overview](#overview)
- [Architecture Principles](#architecture-principles)
- [Authentication Flows](#authentication-flows)
- [Role & Permission Management](#role--permission-management)
- [Components & Responsibilities](#components--responsibilities)
- [Implementation Guide](#implementation-guide)

---

## Overview

**PureArchitecture-Auth** is a Clean Architecture authentication library for **Node.js backends** that provides:

- **Abstraction layer** over external auth providers (Supabase, Auth0, etc.)
- **Role-Based Access Control (RBAC)** with granular permissions
- **Type-safe, functional** error handling with Result/ResultAsync
- **Multi-provider support** through a common interface

### Who Should Use This?

✅ **Backend Node.js applications** that need:

- Centralized authentication management
- Provider-agnostic auth (easy switching between Supabase, Auth0, etc.)
- Role and permission management
- Clean Architecture principles

❌ **Not for:**

- Pure frontend applications (use provider SDKs directly)
- Applications that don't need abstraction over auth providers

---

## Architecture Principles

### Clean Architecture Layers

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

### Key Concepts

**Domain Layer:**

- `User` entity: Contains business logic for roles/permissions
- `Role`, `Permission` Value Objects: Validated, immutable types
- No external dependencies

**Application Layer:**

- Use Cases: Orchestrate business logic
- Return `ResultAsync<T>` (never throw exceptions)
- No direct dependencies on infrastructure

**Infrastructure Boundary:**

- `AuthenticationProvider` interface: Contract for external services
- Your implementation handles Supabase/Auth0/etc.

---

## Authentication Flows

### 1. User Registration

```
Frontend → Backend API → RegisterUserUseCase
                            ↓
                   AuthenticationProvider.signUp()
                            ↓
                   External Provider (Supabase)
                            ↓
                   Returns: { userId, email, tokens, roles, permissions }
```

**Backend Code Example:**

```typescript
import {
    RegisterUserUseCaseImpl,
    AuthenticationProvider,
} from '@gilles-coudert/pure-architecture-auth';

// Your Supabase implementation
const authProvider: AuthenticationProvider = new SupabaseAuthProvider();
const registerUseCase = new RegisterUserUseCaseImpl(authProvider);

// In your API route
const result = await registerUseCase.execute({
    email: 'user@example.com',
    password: 'SecurePass123',
    metadata: { displayName: 'John Doe' },
});

result.match({
    success: (output) =>
        res.json({
            userId: output.userId,
            accessToken: output.accessToken,
            refreshToken: output.refreshToken,
            roles: output.roles,
            permissions: output.permissions,
        }),
    failure: (error) => res.status(400).json({ error: error.code }),
});
```

### 2. User Authentication

```
Frontend → Backend API → AuthenticateUserUseCase
                            ↓
                   AuthenticationProvider.signIn()
                            ↓
                   External Provider validates credentials
                            ↓
                   Returns: { userId, tokens, roles, permissions }
```

**Backend Code Example:**

```typescript
const authenticateUseCase = new AuthenticateUserUseCaseImpl(authProvider);

const result = await authenticateUseCase.execute({
    email: 'user@example.com',
    password: 'SecurePass123',
});

result.match({
    success: (output) => {
        // Set HTTP-only cookies (recommended)
        res.cookie('accessToken', output.accessToken, { httpOnly: true });
        res.cookie('refreshToken', output.refreshToken, { httpOnly: true });
        res.json({ userId: output.userId, roles: output.roles });
    },
    failure: (error) => res.status(401).json({ error: error.code }),
});
```

### 3. Session Validation

```
Frontend sends accessToken → ValidateSessionUseCase
                                ↓
                   AuthenticationProvider.validateAccessToken()
                                ↓
                   Returns: { userId, email, roles, permissions }
```

**Backend Middleware Example:**

```typescript
const validateUseCase = new ValidateSessionUseCaseImpl(authProvider);

async function authMiddleware(req, res, next) {
    const token =
        req.cookies.accessToken || req.headers.authorization?.split(' ')[1];

    const result = await validateUseCase.execute({ accessToken: token });

    result.match({
        success: (output) => {
            req.user = output; // Attach user info to request
            next();
        },
        failure: () => res.status(401).json({ error: 'Unauthorized' }),
    });
}
```

### 4. Token Refresh

```
Frontend sends refreshToken → RefreshSessionUseCase
                                ↓
                   AuthenticationProvider.refreshSession()
                                ↓
                   Returns: { new accessToken, refreshToken }
```

### 5. Logout

```
Frontend → LogoutUserUseCase
            ↓
   AuthenticationProvider.signOut()
            ↓
   Invalidates session on provider
```

### 6. Password Reset Flow

**Step 1: Request Reset**

```
User email → RequestPasswordResetUseCase
                ↓
   AuthenticationProvider.requestPasswordReset()
                ↓
   Provider sends reset email with token
```

**Step 2: Confirm Reset**

```
User submits token + new password → ResetPasswordUseCase
                                        ↓
                   AuthenticationProvider.resetPassword()
                                        ↓
                   Password updated on provider
```

### 7. Email Verification

```
User clicks verification link → VerifyEmailUseCase
                                    ↓
                   AuthenticationProvider.verifyEmail()
                                    ↓
                   Returns updated user info with isEmailVerified: true
```

---

## Role & Permission Management

### Concepts

**Roles:** Named groups (e.g., `admin`, `editor`, `viewer`)
**Permissions:** Granular actions (format: `resource:action`, e.g., `posts:create`, `users:delete`)

### Permission Format

```
resource:action
```

Examples:

- `posts:create` - Can create posts
- `posts:read` - Can read posts
- `posts:*` - Can perform any action on posts (wildcard)
- `*:delete` - Can delete any resource (wildcard)

### Flows

#### Assign Role to User

```
Admin request → AssignRoleUseCase
                    ↓
   AuthenticationProvider.assignRole(userId, role)
                    ↓
   Provider stores role association
```

**Backend Code:**

```typescript
const assignRoleUseCase = new AssignRoleUseCaseImpl(authProvider);

const result = await assignRoleUseCase.execute({
    userId: 'user-123',
    role: 'admin',
});
```

#### Check Permission

```
Authorization check → CheckPermissionUseCase
                        ↓
   1. Fetch user roles/permissions from provider
   2. Create User entity with domain logic
   3. Call user.hasPermission(permission)
                        ↓
   Returns: { hasPermission: true/false }
```

**Backend Middleware:**

```typescript
import {
    CheckPermissionUseCaseImpl,
    Permission,
} from '@gilles-coudert/pure-architecture-auth';

const checkPermissionUseCase = new CheckPermissionUseCaseImpl(authProvider);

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

// Usage in routes
app.post('/posts', requirePermission('posts:create'), createPost);
app.delete('/posts/:id', requirePermission('posts:delete'), deletePost);
```

### Domain Logic - User Entity

The `User` entity provides business logic methods:

```typescript
import { User, Role, Permission } from '@gilles-coudert/pure-architecture-auth';

const userResult = User.create({
    id: 'user-123',
    email: 'user@example.com',
    isEmailVerified: true,
    roles: [Role.create('admin').value],
    permissions: [
        Permission.create('posts:create').value,
        Permission.create('posts:*').value
    ],
    createdAt: new Date(),
    updatedAt: new Date()
});

const user = userResult.value;

// Check specific permission
user.hasPermission(Permission.create('posts:delete').value); // true (wildcard)

// Check role
user.hasRole(Role.create('admin').value); // true

// Check multiple permissions (any)
user.hasAnyPermission([
    Permission.create('posts:delete').value,
    Permission.create('users:create').value
]); // true if user has at least one

// Check multiple permissions (all)
user.hasAllPermissions([...]); // true if user has all
```

---

## Components & Responsibilities

### Your Responsibilities (Backend)

1. **Implement `AuthenticationProvider` interface** for your chosen provider (Supabase example below)
2. **Instantiate Use Cases** with your provider
3. **Call Use Cases** from your API routes/controllers
4. **Handle `ResultAsync`** responses (match success/failure)

### Library Responsibilities

1. **Provide Use Cases** with clean interfaces
2. **Enforce domain rules** (roles, permissions validation)
3. **Return functional errors** (no exceptions thrown)

---

## Implementation Guide

### Step 1: Implement AuthenticationProvider

Example for Supabase:

```typescript
import { createClient } from '@supabase/supabase-js';
import {
    AuthenticationProvider,
    AuthenticationResult,
    UserInfo,
} from '@gilles-coudert/pure-architecture-auth';
import { ResultAsync, generateFailure } from '@gilles-coudert/pure-trace';

export class SupabaseAuthProvider implements AuthenticationProvider {
    private supabase = createClient(
        process.env.SUPABASE_URL!,
        process.env.SUPABASE_KEY!,
    );

    signIn(email: string, password: string): ResultAsync<AuthenticationResult> {
        return ResultAsync.fromPromise(
            this.supabase.auth.signInWithPassword({ email, password }),
            (error) =>
                generateFailure({
                    type: 'processError',
                    code: 'authenticationFailed',
                    detail: String(error),
                }),
        ).chainSuccess((response) => {
            if (response.error || !response.data.session) {
                return ResultAsync.liftFailure(
                    generateFailure({
                        type: 'processError',
                        code: 'invalidCredentials',
                    }),
                );
            }

            // Fetch roles/permissions from your database
            return this.getUserRoles(response.data.user.id).chainSuccess(
                (roles) => {
                    return this.getUserPermissions(
                        response.data.user.id,
                    ).chainSuccess((permissions) => {
                        return ResultAsync.liftSuccess({
                            userId: response.data.user.id,
                            email: response.data.user.email!,
                            accessToken: response.data.session.access_token,
                            refreshToken: response.data.session.refresh_token,
                            expiresAt: new Date(
                                response.data.session.expires_at! * 1000,
                            ),
                            isEmailVerified:
                                !!response.data.user.email_confirmed_at,
                            roles,
                            permissions,
                            metadata: response.data.user.user_metadata,
                        });
                    });
                },
            );
        });
    }

    signUp(
        email: string,
        password: string,
        metadata?: Record<string, unknown>,
    ): ResultAsync<AuthenticationResult> {
        // Similar implementation
    }

    // ... implement all other methods

    getUserRoles(userId: string): ResultAsync<string[]> {
        // Query your database for user roles
        return ResultAsync.fromPromise(
            this.supabase
                .from('user_roles')
                .select('role')
                .eq('user_id', userId),
            (error) =>
                generateFailure({
                    type: 'technicalIssue',
                    code: 'databaseError',
                }),
        ).chainSuccess((response) => {
            return ResultAsync.liftSuccess(
                response.data?.map((r) => r.role) || [],
            );
        });
    }

    getUserPermissions(userId: string): ResultAsync<string[]> {
        // Query your database for user permissions
    }

    assignRole(userId: string, role: string): ResultAsync<void> {
        // Insert into user_roles table
    }

    // ... implement remaining methods
}
```

### Step 2: Set Up Use Cases in Your Backend

```typescript
// auth.service.ts
import {
    AuthenticateUserUseCaseImpl,
    RegisterUserUseCaseImpl,
    ValidateSessionUseCaseImpl,
    // ... other use cases
} from '@gilles-coudert/pure-architecture-auth';
import { SupabaseAuthProvider } from './supabase-auth.provider';

const authProvider = new SupabaseAuthProvider();

export const authService = {
    authenticate: new AuthenticateUserUseCaseImpl(authProvider),
    register: new RegisterUserUseCaseImpl(authProvider),
    validateSession: new ValidateSessionUseCaseImpl(authProvider),
    logout: new LogoutUserUseCaseImpl(authProvider),
    refreshSession: new RefreshSessionUseCaseImpl(authProvider),
    requestPasswordReset: new RequestPasswordResetUseCaseImpl(authProvider),
    resetPassword: new ResetPasswordUseCaseImpl(authProvider),
    verifyEmail: new VerifyEmailUseCaseImpl(authProvider),
    assignRole: new AssignRoleUseCaseImpl(authProvider),
    removeRole: new RemoveRoleUseCaseImpl(authProvider),
    assignPermission: new AssignPermissionUseCaseImpl(authProvider),
    removePermission: new RemovePermissionUseCaseImpl(authProvider),
    checkPermission: new CheckPermissionUseCaseImpl(authProvider),
};
```

### Step 3: Use in API Routes

```typescript
// routes/auth.routes.ts
import { authService } from '../services/auth.service';

app.post('/auth/register', async (req, res) => {
    const result = await authService.register.execute({
        email: req.body.email,
        password: req.body.password,
        metadata: req.body.metadata,
    });

    result.match({
        success: (output) => res.status(201).json(output),
        failure: (error) => res.status(400).json({ error: error.code }),
    });
});

app.post('/auth/login', async (req, res) => {
    const result = await authService.authenticate.execute({
        email: req.body.email,
        password: req.body.password,
    });

    result.match({
        success: (output) => {
            res.cookie('accessToken', output.accessToken, {
                httpOnly: true,
                secure: true,
            });
            res.cookie('refreshToken', output.refreshToken, {
                httpOnly: true,
                secure: true,
            });
            res.json({
                userId: output.userId,
                email: output.email,
                roles: output.roles,
                permissions: output.permissions,
            });
        },
        failure: (error) => res.status(401).json({ error: error.code }),
    });
});
```

### Step 4: Database Schema for Roles/Permissions

**Supabase Example:**

```sql
-- Table: user_roles
CREATE TABLE user_roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, role)
);

-- Table: user_permissions
CREATE TABLE user_permissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    permission TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, permission)
);

-- Indexes
CREATE INDEX idx_user_roles_user_id ON user_roles(user_id);
CREATE INDEX idx_user_permissions_user_id ON user_permissions(user_id);
```

---

## Error Handling

All use cases return `ResultAsync<T>`, which can be matched:

```typescript
result.match({
    success: (value) => {
        // Handle success
    },
    failure: (error) => {
        // error.code: string (e.g., 'invalidCredentials', 'invalidToken')
        // error.type: 'processError' | 'technicalIssue'
        // error.detail?: string
    },
});
```

**Common Error Codes:**

- `invalidCredentials` - Wrong email/password
- `invalidToken` - Token expired or malformed
- `invalidEmail` - Email format invalid
- `invalidPermissionFormat` - Permission not in `resource:action` format
- `roleAlreadyExists` - Role already assigned to user
- `permissionNotFound` - Permission not found on user

---

## Testing

The library includes Gherkin feature tests:

```bash
npm run test
```

**Test Coverage:**

- ✅ Authentication (register, login, logout)
- ✅ Session management (validate, refresh)
- ✅ Email verification
- ✅ Password management (reset, change)
- ✅ Role assignment/removal
- ✅ Permission assignment/removal/checking
- ✅ Wildcard permissions

---

## Summary

**This library handles:**

- ✅ Clean Architecture structure
- ✅ Use cases with functional error handling
- ✅ Domain logic for roles/permissions
- ✅ Provider abstraction

**You handle:**

- ✅ Implementing `AuthenticationProvider` for your chosen service
- ✅ Database schema for roles/permissions
- ✅ API routes/controllers
- ✅ HTTP response formatting

**Flow:** `Frontend → Your API → Use Cases → Your Provider Implementation → External Service (Supabase, etc.)`
