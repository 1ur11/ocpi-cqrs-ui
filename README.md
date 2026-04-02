# OCPI CQRS Dashboard

Real-time dashboard for monitoring and simulating EV charging sessions.
Companion UI for the [ocpi-cqrs](https://github.com/1ur11/ocpi-cqrs) backend
(NestJS + CQRS + Event Sourcing).

## What It Does

A single-page dashboard with four panels and a sessions table, all refreshing
every 5 seconds:

- **Charging Infrastructure** — browse locations and EVSEs. Click any EVSE to
  start a simulation on it
- **Simulator** — start and stop EV charging simulations. Configurable
  location, EVSE, connector, and token
- **Event Stream** — live feed of domain events from the event store
  (started / updated / completed), color-coded by type
- **Sessions Table** — sortable table of all charging sessions with status,
  energy, cost, and timestamps

A stats bar at the top shows total events, total sessions, active charging
sessions, and running simulations.

## Tech Stack

- **Next.js 16** — App Router, server components for initial data fetch
- **React 19** — client components with hooks
- **TanStack Query 5** — server-state management, 5 s polling
- **TanStack Table 8** — sortable data table
- **shadcn/ui + Radix** — headless UI components
- **Tailwind CSS 4** — styling
- **TypeScript 5** — strict mode

## Quick Start

Prerequisites: the [ocpi-cqrs](https://github.com/1ur11/ocpi-cqrs) backend
must be running (`docker compose up -d`, then start the three backend apps).

```bash
cp .env.example .env   # set API_URL if backend is not on localhost:3000
npm install
npm run dev            # http://localhost:4001
```

## Environment

**`API_URL`** (default `http://localhost:3000`) — backend NestJS API URL.
Server-only, never sent to the browser.

## Project Structure

```text
src/
  app/
    page.tsx              — dashboard page (SSR initial fetch)
    layout.tsx            — root layout, QueryProvider
    api/                  — Next.js route handlers (proxy to backend)
      sessions/           — GET /api/sessions
      locations/          — GET /api/locations
      events/             — GET /api/events
      simulator/          — start, stop, active, models
  components/
    dashboard/            — dashboard layout, stats bar
    sessions/             — sessions table + columns
    locations/            — locations panel, EVSE tiles
    simulator/            — simulator panel, start dialog
    events/               — event stream, type badges
    ui/                   — shadcn/ui primitives
  hooks/                  — React Query hooks (sessions, locations, events, simulator)
  lib/
    api/                  — server-side fetch functions
    types/                — TypeScript interfaces (mirrors backend domain)
  providers/
    query-provider.tsx    — QueryClient configuration
```

## Architecture

**API Proxy** — the frontend calls its own `/api/*` route handlers, which
forward requests to the NestJS backend. This keeps the `API_URL` server-side
and provides a single origin for the browser.

**SSR + Client Hydration** — `page.tsx` fetches initial data on the server
and passes it as `initialData` to React Query hooks. After hydration, hooks
take over with polling.

**Polling** — React Query `refetchInterval` drives all real-time updates
(5 s for sessions/locations/events, 3 s for active simulations). No
WebSockets needed.
