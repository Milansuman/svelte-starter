# Svelte Starter

Simple full-stack starter with:

- SvelteKit frontend
- Hono backend
- PostgreSQL database
- Better Auth
- Docker (for local Postgres)

## Project Structure

```text
.
├── frontend/   # SvelteKit app
├── backend/    # Hono API + auth + DB layer
└── docker-compose.yml  # Local Postgres
```

## Prerequisites

- Bun installed
- Docker and Docker Compose installed

## Environment Variables

Create the following env files.

### Root `.env` (used by Docker Compose)

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=app
```

### backend/.env

```env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/app
```

### frontend/.env

```env
PUBLIC_BACKEND_URL=http://localhost:3000
```

## Local Development

1. Install dependencies:

```bash
cd backend && bun install
cd ../frontend && bun install
```

2. Start Postgres:

```bash
docker compose up -d
```

3. Apply database schema:

```bash
cd backend
bun run db:push
```

4. Run backend:

```bash
cd backend
bun run dev
```

5. Run frontend (new terminal):

```bash
cd frontend
bun run dev
```

Frontend runs on http://localhost:5173

---

NB: This template is a work in progress, to be completed whenever I feel like it