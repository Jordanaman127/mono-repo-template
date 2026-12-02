# Project Template

A full-stack TypeScript monorepo with a web app, mobile app, and shared API.

## Stack

| Layer | Technology |
|-------|-----------|
| **Monorepo** | Bun workspaces |
| **API** | [Hono](https://hono.dev) (Bun runtime) |
| **Web** | [Next.js 16](https://nextjs.org) (App Router) |
| **Mobile** | [Expo SDK 58](https://expo.dev) + [Expo Router](https://docs.expo.dev/router/introduction/) |
| **Auth** | [Better Auth](https://better-auth.com) (email/password + social + organizations) |
| **Database** | PostgreSQL + [Drizzle ORM](https://orm.drizzle.team) |
| **Styling (Web)** | [Tailwind CSS v4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) |
| **Styling (Mobile)** | [NativeWind](https://www.nativewind.dev) (Tailwind for React Native) |
| **Data Fetching** | [TanStack React Query](https://tanstack.com/query) |
| **State** | [Zustand](https://zustand.docs.pmnd.rs) |

## Structure

```
apps/
  api/          → Hono API server with Better Auth
  web/          → Next.js web app
  mobile/       → Expo mobile app

packages/
  database/     → Drizzle schema & migrations
  query/        → Shared React Query keys, options & API client
  shared/       → Shared types & permissions
  ui/           → Tailwind preset & design tokens
```

## Prerequisites

- [Bun 1.4.5](https://bun.sh) (runtime and package manager)
- [Node.js](https://nodejs.org) 22.13+ on the 22.x line, 24.3+ on 24.x, or 26+ for Expo SDK 58
- [direnv](https://direnv.net) (environment variable management)
- PostgreSQL (local or remote)
- iOS Simulator or Android Emulator (for mobile)

## Setup

### 1. Clone & install

```sh
git clone https://github.com/tryrecall/project-template.git
cd project-template
bun install
```

### 2. Configure environment

This project uses [direnv](https://direnv.net) to manage environment variables. Copy the example file and allow it:

```sh
cp .env.example .envrc
direnv allow
```

Edit `.envrc` with your values:

```sh
# Database
export DATABASE_URL="postgres://user:pass@localhost:5432/mydb"

# Better Auth
export BETTER_AUTH_SECRET="your-secret-at-least-32-characters-long"
export BETTER_AUTH_URL="http://localhost:3000"

# API
export API_URL="http://localhost:3000"

# CORS
export CORS_ORIGIN="http://localhost:3001"

# Node
export NODE_ENV="development"
```

> **Important:** The `.envrc` file is gitignored. You must create it locally. Without it, the API and auth will not work.

### 3. Set up the database

```sh
bun run db:generate
bun run db:migrate
```

### 4. Run the apps

```sh
# In separate terminals:
bun run dev:api      # API on http://localhost:3000
bun run dev:web      # Web on http://localhost:3001
bun run dev:mobile   # Expo dev server
```

## Scripts

| Script | Description |
|--------|-------------|
| `bun run dev:api` | Start the Hono API server |
| `bun run dev:web` | Start the Next.js dev server |
| `bun run dev:mobile` | Start the Expo dev server |
| `bun run db:generate` | Generate Drizzle migrations |
| `bun run db:migrate` | Run database migrations |
| `bun run typecheck` | Type-check the entire monorepo |
