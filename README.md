# Wedding Plug Client Portal

A client portal built with React, TypeScript, and Vite for managing wedding planning activities, vendor discovery, and event milestone tracking.

## Overview

This app includes:

- A public landing page (`/`)
- A login screen (`/login`)
- A protected client planner dashboard (`/planner`)
- Nested planner routes for the dashboard and vendor directory
- A mock authentication flow backed by `localStorage`

## Features

- Client-facing route protection using a layout route
- Nested routing with `react-router-dom` v7
- Simple authentication context and reusable `useAuth` hook
- Dashboard metrics and vendor directory placeholder pages
- Basic UI styling and layout structure

## Stack

- React 19
- TypeScript 6
- Vite
- React Router DOM 7
- ESLint

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open the app in your browser at:

```bash
http://localhost:5173
```

> Note: Do not open `index.html` directly with `file://` — the app requires Vite’s development server to load modules correctly.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## App Structure

- `src/main.tsx` — application entry point
- `src/App.tsx` — top-level app wrapper with `BrowserRouter`
- `src/routes.tsx` — route definitions and nested routes
- `src/layouts/ClientLayout.tsx` — protected layout for client planner routes
- `src/context/AuthContext.tsx` — authentication state provider
- `src/hooks/useAuth.tsx` — hook for accessing auth state
- `src/pages/` — page components for home, login, dashboard, and vendors
- `src/utils/formatCurrency.ts` — helper for formatting values

## Routing

The main routes are:

- `/` → `Home`
- `/login` → `Login`
- `/planner` → `ClientLayout` with nested `ClientDashboard`
- `/planner/vendors` → `VendorDirectory`

A fallback route renders a simple `Page Not Found` message for unknown URLs.

## Authentication

Authentication is currently mocked:

- `Login` stores a mock token and user object in `localStorage`
- `AuthContext` restores the session from `localStorage`
- `ClientLayout` protects `/planner` content based on authentication and user role

## Notes

- The current app uses a mocked auth flow and no real backend integration.
- `src/App.tsx` initializes a default `auth` state; you can replace this with `AuthProvider` when ready.
- The `Outlet` in `ClientLayout` renders nested child routes under `/planner`.

## Scripts

- `npm run dev` — start Vite in development mode
- `npm run build` — compile the app for production
- `npm run preview` — locally preview the built app
- `npm run lint` — run ESLint checks

## License

This repository does not include a license file. Add one if you want to open-source this project.
