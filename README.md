# u-planner

A personal productivity app for weekly planning, task management, and linked notes.

## Technologies Used

- **Frontend** — React 19, Vite, TypeScript, TanStack Router, Tailwind CSS, shadcn/ui, Radix UI, Lucide React, Tabler Icons, React Hook Form, Zod, Axios, date-fns, React Big Calendar
- **Backend** — Node.js, Express 5, TypeScript, CORS, dotenv, tsx
- **Database** — PostgreSQL with raw SQL through the `postgres` client
- **Shared Packages** — npm workspaces with `@u-planner/types`
- **Tooling** — ESLint, TypeScript ESLint, Vite React plugin, React Compiler preset, Tailwind CSS Vite plugin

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
