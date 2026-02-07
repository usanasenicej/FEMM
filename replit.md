# MyFire - Fire Extinguisher Management App

## Overview
A fire extinguisher lifecycle and management application built with React, Express, and TypeScript. Imported from Figma design. The app provides a dashboard for tracking extinguisher inventory, lifecycle stages, metrics, and search/export capabilities.

## Recent Changes
- 2025-02-07: Migrated from Figma to Replit environment
- Fixed deployment build config (ESM → CJS) to match Replit deployment expectations

## Project Architecture

### Tech Stack
- **Frontend**: React 18, Vite, TailwindCSS, Radix UI, shadcn/ui components
- **Backend**: Express.js with TypeScript
- **Routing**: wouter (client-side), Express (API)
- **State Management**: TanStack React Query
- **Database ORM**: Drizzle ORM (Neon Postgres ready)
- **Build**: Vite (client) + esbuild (server)

### Structure
```
client/           - React frontend
  src/
    components/ui/ - shadcn/ui component library
    pages/         - Page components (MyFire main page)
    pages/sections/ - Section components (sidebar, metrics, lists, etc.)
    hooks/         - Custom React hooks
    lib/           - Utilities (queryClient, utils)
server/           - Express backend
  index.ts        - Server entry point (port 5000)
  routes.ts       - API route definitions
  storage.ts      - Data storage interface (in-memory)
  vite.ts         - Vite dev server integration
shared/           - Shared types and schemas
  schema.ts       - Drizzle schema definitions
```

### Key Configuration
- Server binds to `0.0.0.0:5000`
- Development: `npm run dev` (tsx for TypeScript execution)
- Production build: `npm run build` → outputs CJS to `dist/index.cjs`
- Deployment target: Replit Autoscale

## User Preferences
- None documented yet