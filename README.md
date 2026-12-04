# Qurovo-Task

A secure, full-stack authentication application built with Next.js, TypeScript, and Tailwind CSS. Qurovo provides user registration, authentication, session management, and account deletion with persistent JSON-based storage.

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <a href="https://qurovo-auth.onrender.com">
    <img src="https://img.shields.io/badge/Live-Demo-brightgreen?logo=render&logoColor=white" alt="Live Demo" />
  </a>
</p>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Application Architecture](#application-architecture)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Authentication Flow](#authentication-flow)
- [API Reference](#api-reference)
- [Data Persistence](#data-persistence)
- [Deployment](#deployment)
- [Security](#security)
- [Validation and Testing](#validation-and-testing)
- [Production Considerations](#production-considerations)

---

## Overview

Qurovo is a full-stack authentication application designed with a focus on clean architecture, secure authentication, and maintainable code.

The application provides a complete authentication workflow, allowing users to create accounts, sign in, manage authenticated sessions, and permanently delete their accounts.

User information is stored in a local JSON file, ensuring that registered accounts persist across local application restarts.

## Features

### Authentication
- User registration with name, email, and password.
- User login with credential verification.
- Secure password hashing using bcrypt.
- Session management using signed JWTs.
- HTTP-only session cookies.
- User logout and session invalidation.

### Account Management
- Protected dashboard for authenticated users.
- Display of authenticated user information.
- Account deletion with typed confirmation.
- Automatic session clearing after account deletion.

### User Experience
- Responsive authentication interface.
- Login and signup mode switching.
- Password visibility toggle.
- Form validation and error feedback.
- Loading states during API requests.
- Confirmation modal for destructive actions.

### Data Management
- Local JSON-based user storage.
- Automatic creation of the storage directory and file.
- Persistent user records across application restarts.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack React framework |
| React 19 | User interface |
| TypeScript | Static type checking |
| Tailwind CSS 4 | Styling and responsive design |
| Zod | Request validation |
| bcryptjs | Password hashing and verification |
| jose | JWT-based session management |
| Lucide React | Interface icons |
| Node.js File System | JSON-based data persistence |

---

## Application Architecture

Qurovo follows a modular application structure that separates the user interface, API endpoints, authentication utilities, and data access logic.

```text
Client Components
       |
       v
Next.js App Router
       |
       v
API Route Handlers
       |
       v
Authentication Utilities
       |
       +------ Session Management
       |
       +------ Password Verification
       |
       v
JSON Data Storage
       |
       v
data/users.json
```

This separation keeps authentication logic and data operations outside the presentation layer.

---

## Project Structure

```text
qurovo/
│
├── data/
│   └── users.json
│
├── public/
│   └── images/
│       └── healthcare-hero.png
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── auth/
│   │   │       ├── signup/
│   │   │       │   └── route.ts
│   │   │       ├── login/
│   │   │       │   └── route.ts
│   │   │       ├── logout/
│   │   │       │   └── route.ts
│   │   │       └── delete/
│   │   │           └── route.ts
│   │   │
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   │
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   │   ├── AuthHeader.tsx
│   │   │   │   ├── AuthTabs.tsx
│   │   │   │   ├── AuthInput.tsx
│   │   │   │   ├── PasswordInput.tsx
│   │   │   │   └── AuthFooter.tsx
│   │   │   │
│   │   │   ├── AuthLayout.tsx
│   │   │   ├── AuthForm.tsx
│   │   │   └── types.ts
│   │   │
│   │   └── dashboard/
│   │       ├── LogoutButton.tsx
│   │       └── DeleteAccountButton.tsx
│   │
│   ├── lib/
│   │   ├── auth.ts
│   │   ├── current-user.ts
│   │   ├── session.ts
│   │   └── users.ts
│   │
│   └── types/
│       └── user.ts
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

> The structure above describes the main application modules. Configuration files and additional assets may vary.

---

## Prerequisites

Before running the project, ensure you have:

- Node.js 20.9 or later.
- npm (included with Node.js).
- Git.
- A terminal or code editor.

Check your installed versions:

```bash
node --version
npm --version
git --version
```

---

## Getting Started

Follow these steps to run Qurovo locally.

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

Navigate into the project directory:

```bash
cd qurovo_project
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create your local environment file.

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env.local
```

**macOS / Linux:**

```bash
cp .env.example .env.local
```

### 4. Generate a secure session secret

Generate a cryptographically secure secret using OpenSSL:

```bash
openssl rand -base64 32
```

Alternatively, on Windows PowerShell:

```powershell
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
[Convert]::ToBase64String($bytes)
$rng.Dispose()
```

Add the generated value to `.env.local`:

```env
SESSION_SECRET=your_generated_secret
```

Never commit your actual environment secrets.

### 5. Start the development server

```bash
npm run dev
```

Open the application:

http://localhost:3000

The application will automatically create `data/users.json` when user storage is first accessed, if the file does not already exist.

---

## Environment Variables

| Variable | Description | Required |
|---|---|---|
| `SESSION_SECRET` | Secret used to sign and verify authentication tokens | Yes |

Example `.env.example`:

```env
SESSION_SECRET=replace_with_a_secure_random_secret
```

The actual `.env.local` file must remain private and should never be committed to version control.

`NODE_ENV` is managed automatically by Next.js for development and production execution.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm start` | Starts the production server |
| `npm run lint` | Runs ESLint |
| `npx tsc --noEmit` | Performs TypeScript type checking |

### Production build

```bash
npm run build
```

### Start production server

```bash
npm start
```

---

## Authentication Flow

### Registration

1. User submits their name, email, and password.
2. The API validates the submitted data.
3. The email is normalized to lowercase.
4. Duplicate email addresses are rejected.
5. The password is hashed using bcrypt.
6. The new user record is saved to `data/users.json`.

### Login

1. User submits their email and password.
2. The API validates the credentials.
3. The submitted password is compared against the stored password hash.
4. A signed JWT session is created.
5. The session is stored in an HTTP-only cookie.
6. The authenticated user is redirected to the dashboard.

### Logout

1. User requests logout.
2. The session cookie is cleared.
3. The user is redirected to the authentication page.

### Account Deletion

1. An authenticated user selects Delete Account.
2. A confirmation modal is displayed.
3. The user must type `Delete-Account`.
4. The API validates the confirmation text and active session.
5. The user's record is permanently removed from the JSON file.
6. The session cookie is cleared.
7. The user is redirected to the authentication page.

---

## API Reference

All authentication endpoints are available under `/api/auth`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Registers a new user |
| POST | `/api/auth/login` | Authenticates a user |
| POST | `/api/auth/logout` | Ends the current session |
| POST | `/api/auth/delete` | Deletes the authenticated user's account |

### Signup

**Endpoint:** `POST /api/auth/signup`

Example request:

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "securepassword"
}
```

### Login

**Endpoint:** `POST /api/auth/login`

Example request:

```json
{
  "email": "test@example.com",
  "password": "securepassword"
}
```

### Logout

**Endpoint:** `POST /api/auth/logout`

No request body is required.

### Delete Account

**Endpoint:** `POST /api/auth/delete`

Example request:

```json
{
  "confirmationText": "Delete-Account"
}
```

All endpoints return JSON responses with a success indicator and an appropriate message.

---

## Data Persistence

Qurovo uses a local JSON file for user storage.

**Storage location:**

```text
data/users.json
```

Each user record contains:

```json
{
  "id": "generated-user-id",
  "name": "Test User",
  "email": "test@example.com",
  "passwordHash": "bcrypt-hashed-password",
  "createdAt": "ISO-8601-timestamp"
}
```

### Persistence behavior

- User records are written to the local filesystem.
- Existing records are loaded when the application accesses user storage.
- The storage file is created automatically if it does not exist.
- User records remain available after local application restarts, provided the file is preserved.

**Important:** JSON file storage is intended for this project's assignment requirements and local execution. Production deployments require a persistent filesystem. Ephemeral serverless filesystems, multiple application instances, and concurrent writes can cause data loss or consistency problems. A production multi-instance system should use a managed database or another suitable persistent storage service.

---

## Deployment

### Live Deployment

Qurovo has been independently deployed on Render.

**Live Application:** [https://qurovo-auth.onrender.com](https://qurovo-auth.onrender.com)

### Important: Data Persistence and Hosting Limitations

The application uses JSON-based file storage (`data/users.json`) as required by the project implementation.

- **Local Environment:** User records persist across application restarts because they are stored in a local JSON file. The data remains available as long as the file is preserved.
- **Render Free Deployment:** The application is deployed and accessible, but Render's free instance uses an ephemeral filesystem. Consequently, user records stored in the JSON file are not guaranteed to survive service restarts, redeployments, or instance replacement.
- **Persistent Cloud Storage:** To retain user records in the deployed application, a paid Render Persistent Disk can be configured. The application's storage path must also be updated to use the disk's mount directory.

**Note:** The current deployment demonstrates the application's functionality. Persistent cloud storage has not been configured, so the live deployment should be treated as a demonstration rather than permanent user-data storage.

The local JSON-based implementation remains functional and preserves registered user records across local application restarts.

## Security

Qurovo implements several authentication security measures:

- Passwords are stored as bcrypt hashes rather than plaintext.
- Authentication sessions use signed JWTs.
- Session cookies are HTTP-only.
- Secure cookies are enabled in production.
- SameSite cookie protection is configured.
- API request data is validated using Zod.
- Authenticated routes verify the current session.
- Account deletion requires an explicit confirmation phrase.
- Environment secrets are kept outside version control.

---

## Validation and Testing

Before submitting changes, run the following checks:

### TypeScript

```bash
npx tsc --noEmit
```

### Lint

```bash
npm run lint
```

### Production build

```bash
npm run build
```

Also manually verify the following:

- Successful user registration.
- Duplicate email rejection.
- Successful and unsuccessful login.
- Session persistence after refreshing the dashboard.
- Logout functionality.
- Protected route behavior.
- Account deletion with the correct confirmation phrase.
- Persistence of registered accounts after restarting the local server.

---

## Production Considerations

Before deploying Qurovo in a real production environment, consider:

- Replacing local JSON storage with a persistent database.
- Adding atomic and concurrency-safe data operations.
- Implementing rate limiting for authentication endpoints.
- Adding robust CSRF protection where appropriate.
- Configuring secure secret management.
- Setting up monitoring and structured logging.
- Establishing backup and recovery procedures.
- Using HTTPS for all production traffic.

The current implementation is designed around the project's local JSON storage requirement and should not be treated as a fully production-hardened, horizontally scalable authentication service.

---

<p align="center">
  Built with Next.js, TypeScript, and attention to detail.
</p>