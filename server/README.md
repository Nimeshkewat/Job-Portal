# Job portal backend

Node.js, Express, TypeScript, Prisma, and Neon PostgreSQL backend.

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set `DATABASE_URL` to your Neon connection string.
3. Generate the Prisma client with `npm run db:generate`.
4. Start the development server with `npm run dev`.

The health endpoint is available at `GET /api/health`.

Run `npm run lint` to check the code with ESLint, `npm run format` to format it
with Prettier, and `npm run format:check` to check formatting without changes.
Use `npm run build` to type-check and compile it.

Throw `new ApiError(statusCode, message)` in a route or controller to return a
consistent JSON error response. Unhandled errors are logged and returned as a
generic 500 response. Express 5 forwards rejected promises from async routes to
the error middleware automatically.

Use `npm run db:migrate` to create a migration after adding models to
`prisma/schema.prisma`, or `npm run db:push` to synchronize a development
database without creating a migration.
