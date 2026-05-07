# u-planner

A personal productivity app for weekly planning, task management, and linked notes.

## Stack

- **Frontend** — React, TanStack Router, shadcn/ui, Tailwind CSS
- **Backend** — Node.js, Express 5, TypeScript
- **Database** — PostgreSQL (raw SQL via `postgres`)
- **Monorepo** — npm workspaces

## Getting started

**Prerequisites:** Node.js 20+, PostgreSQL running locally.

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```
   Fill in `DATABASE_URL` and `CORS_ORIGIN` in `backend/.env`.

3. Run migrations:
   ```bash
   npm run migrate
   ```

4. Start the dev servers:
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```

Frontend runs on `http://localhost:5173`, backend on `http://localhost:3001`.

## Project structure

```
u-planner/
├── backend/     # Express API, repository pattern, SQL migrations
├── frontend/    # React SPA, TanStack Router, shadcn/ui components
└── packages/    # Shared types
```
