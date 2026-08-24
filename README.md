# Relay

Relay is a backend integration platform built to explore production-style OAuth 2.0 and third-party API integration patterns.

The project currently integrates with Google using the OAuth 2.0 Authorization Code Flow and manages integration credentials server-side.

## Tech Stack

- TypeScript
- NestJS
- PostgreSQL
- Prisma
- Docker
- REST APIs
- OAuth 2.0

## Features

- Google OAuth 2.0 Authorization Code Flow
- OAuth consent and callback handling
- Server-side access and refresh token management
- Persistent integration connection storage with PostgreSQL and Prisma
- Access token refresh using stored credentials
- Dockerized PostgreSQL development environment

## OAuth Flow

1. The client requests a Google connection through the Relay API.
2. Relay generates the Google OAuth consent URL.
3. Google redirects the user back to the callback endpoint with an authorization code.
4. Relay exchanges the authorization code for access and refresh tokens.
5. The integration connection and refresh token are stored server-side.
6. Relay can use the stored refresh token to obtain new access tokens without exposing credentials to the client.

## Project Setup

```bash
pnpm install
```

Create the required environment configuration:

```env
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=
DATABASE_URL=
```

Start PostgreSQL:

```bash
docker compose up -d
```

Run database migrations:

```bash
pnpm prisma migrate dev
```

Start the application:

```bash
pnpm start:dev
```

## Status

This project is under active development. The current focus is building a reusable foundation for secure third-party integrations, starting with Google OAuth 2.0.
