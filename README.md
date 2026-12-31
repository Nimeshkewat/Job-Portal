# Job Portal

A full-stack job portal connecting candidates and recruiters, with an admin workspace for managing users, companies, and job listings.

## Live demo

**Live application:** https://job-portal-ebon-tau.vercel.app

## Screenshots

### Home page

![Home page](docs/screenshots/homepage.png)

### Registration page

![Registration page](docs/screenshots/registrationpage.png)

### Job page

![Job page](docs/screenshots/jobpage.png)

### Profile page

![Profile page](docs/screenshots/profilepage.png)

### Recruiter workspace

![Recruiter workspace](docs/screenshots/recruiterworkspacepage.png)

### Admin workspace

![Admin workspace](docs/screenshots/adminworkspacepage.png)

## Features

### Candidates

- Register, verify email, sign in, and recover a password
- Browse and search job listings and view job details
- Apply for jobs and review applications
- Manage profile information, profile image, and resume
- Change password or deactivate an account

### Recruiters

- Set up and manage a company profile
- Create, edit, and delete job listings
- Review applicants and manage application statuses

### Admin (single account)

- Manage platform statistics, users, company approvals, and job listings
- Admin accounts cannot be created through public registration; provision the admin account separately
- A PostgreSQL partial unique index enforces a maximum of one admin account after migrations are applied

## Technology

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, TanStack Query
- **Backend:** Node js, Express, TypeScript
- **Database:** PostgreSQL with Prisma ORM
- **Other services:** Redis, Cloudinary, Brevo

## What I learned

While building this project, I learned how to work with PostgreSQL through Prisma ORM and how to integrate Redis into a full-stack application.

## Project structure

```text
client/   React frontend
server/   Express API, Prisma schema, and migrations
```

## Prerequisites

- Node.js 22.x and npm
- A PostgreSQL database and connection string (the server uses Prisma's Neon adapter)
- A reachable Redis instance
- Cloudinary credentials for image and resume uploads
- A Brevo API key and verified sender email for email delivery

## Local setup

### 1. Configure the server

Create `server/.env` and provide your own values:

```env
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Use a PostgreSQL connection string compatible with Neon.
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require
REDIS_URL=redis://localhost:6379

ACCESS_SECRET=replace-with-a-long-random-secret
REFRESH_SECRET=replace-with-another-long-random-secret

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

BREVO_API_KEY=
SENDER_EMAIL=
```

The server requires the database, Redis, Cloudinary, and Brevo configuration to start and support the corresponding features.

Install dependencies, generate Prisma Client, apply database migrations, and start the API:

```bash
cd server
npm install
npm run db:generate
npm run db:migrate
npm run dev
```

The API listens on port `3000` by default. Its health endpoint is `http://localhost:3000/api/health`.

### 2. Configure and start the frontend

Create `client/.env`:

```env
VITE_BACKEND_URL=http://localhost:3000/api/v1
```

In another terminal:

```bash
cd client
npm install
npm run dev
```

## Build and quality checks

Run the available checks from each package directory:

```bash
npm run lint
npm run build
```

The server also provides `npm run typecheck`, `npm run format`, `npm test`, and `npm run db:studio`.

## Continuous integration

The [CI workflow](.github/workflows/ci.yml) runs on pushes and pull requests targeting `main` or `develop`. It uses Node.js 22.x and validates the server and client independently:

- **Server:** install dependencies, generate the Prisma client, type-check TypeScript, lint, run tests, check formatting, and build
- **Client:** install dependencies, lint, and build

## Tests

The server uses Vitest and Supertest for API tests. The current suite covers authentication, job browsing and posting, and job application submission. Database, Redis, and email dependencies are mocked, so these tests do not require running external services.

Run the server test suite from the `server` directory:

```bash
cd server
npm test
```

## Deployment notes

- Set the frontend's `VITE_BACKEND_URL` to the deployed API base URL, including `/api/v1`.
- Set the server's `FRONTEND_URL` to the deployed frontend origin.
- Configure the production PostgreSQL, Redis, Cloudinary, and Brevo credentials in the hosting provider's environment settings.
- Apply committed Prisma migrations during deployment with `npx prisma migrate deploy`.
