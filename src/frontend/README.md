# validatestack - Frontend

React frontend application built with Vite, TypeScript, and Tailwind CSS.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs on http://localhost:3000

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run test:e2e` - Run Playwright E2E tests
- `npm run preview` - Preview production build locally

## Project Structure

- `src/pages/` - Page components
- `src/components/` - Reusable UI components
- `src/api/` - API client functions
- `e2e/` - End-to-end tests

## Running E2E Tests

**Important:** Backend must be running on port 4000

```bash
# Terminal 1: Start backend
cd ../src && npm run dev

# Terminal 2: Start frontend
npm run dev

# Terminal 3: Run tests
npm run test:e2e
```

## Adding New Pages

1. Update `bang.yaml` with new journeys/actions
2. Run `bangstack generate` from project root
3. New pages and components will be generated

## Styling

This project uses Tailwind CSS for styling. See `tailwind.config.js` for theme configuration.
