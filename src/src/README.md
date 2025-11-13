# validatestack - Backend

Backend API server built with Express, TypeScript, and Prisma.

## Quick Start

```bash
# Setup (first time only)
./setup.sh

# Start development server
npm run dev
```

Server runs on http://localhost:4000

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm test` - Run unit tests
- `npm run build` - Build for production
- `npx prisma studio` - Open database GUI

## Project Structure

- `actions/` - Business logic (one file per action)
- `lib/db/` - Database client and utilities
- `lib/observability/` - Logging, tracing, and metrics
- `routes/` - Express route definitions
- `tests/` - Unit tests for actions
- `server.ts` - Express app configuration

## Adding New Actions

1. Update `bang.yaml` with new action definition
2. Run `bangstack generate` from project root
3. Implementation will be generated in `actions/`
4. Tests will be generated in `tests/actions/`

## Database Changes

```bash
# Create migration
npx prisma migrate dev --name add_new_field

# Reset database (warning: deletes all data)
npx prisma migrate reset
```
