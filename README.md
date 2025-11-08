# AI-Powered Crop Yield Prediction and Optimization

Full-stack app providing yield predictions, optimization recommendations, alerts, and a multi-role dashboard for farmers, officers, and admins.

## Monorepo Layout

- `web/` – React + Vite + TypeScript frontend (MUI, React Router, React Query, i18n, PWA)
- `server/` – Node.js + Express + TypeScript API (JWT auth, mock users, recommendations)

## Features

- Dashboard: KPIs, hero with image, yield trend chart, Today summary
- Predictions: crop/region/area + features (rainfall, temp, pH, NPK) with results and recs
- Optimization: constraints (max water, fertilizer budget), recommendations, irrigation schedule
- Alerts: filter by type, search, sort by severity, detail dialog with actions
- Settings: profile fetch/update via `/api/users/me`, preferences (push, offline)
- Auth: Login/Signup, roles, protected routes; token stored in localStorage
- i18n: English/Hindi toggle
- PWA: offline shell via `vite-plugin-pwa`

## Requirements

- Node.js 18+
- npm 9+

## Getting Started

Open two terminals.

### 1) API Server

```bash
cd server
npm install
npm run dev
```

- Runs `http://localhost:4000`
- Health: `GET /health`
- Auth:
  - `POST /api/auth/signup` { email, password, name, role }
  - `POST /api/auth/login` { email, password }
- Users:
  - `GET /api/users/me` (Bearer token)
  - `PUT /api/users/me` { name } (Bearer token)
- Seeded admin: `admin@demo.com` / `admin123`

### 2) Web Frontend

```bash
cd web
npm install
npm run dev
```

App at `http://localhost:5173`. Home is public; after login/signup go to `/dashboard`.

## Configuration

Frontend uses `VITE_API_URL` (optional) else defaults to `http://localhost:4000/api`.

`web/.env.local` (optional):
```env
VITE_API_URL=http://localhost:4000/api
```

Backend uses `JWT_SECRET` (optional; default `dev-secret`).

`server/.env`:
```env
JWT_SECRET=replace-with-strong-secret
PORT=4000
```

## Tech Stack

Frontend: React 19, Vite, TypeScript, MUI 7, Recharts, React Router, React Query, Zustand, i18next, vite-plugin-pwa

Backend: Express, TypeScript, jsonwebtoken, bcryptjs, zod, helmet, cors, morgan

## Scripts

Frontend `web/package.json`
- `dev` – Vite dev server
- `build` – typecheck + build
- `preview` – preview prod build

Backend `server/package.json`
- `dev` – ts-node-dev (watch)
- `build` – compile TS
- `start` – run built server

## Architecture Notes

- `ProtectedRoute` guards app routes by checking token/role from Zustand.
- `web/src/api/client.ts` centralizes axios with Bearer token interceptor.
- `AppLayout` provides app bar, toggleable drawer, content, and footer.
- Alerts page demonstrates filters, search, severity sorting, and modal details.

## Roadmap

- Connect real ML service (Python/TF/sklearn) for predictions/optimization
- Role-specific UI and audit logging
- Push notifications and offline sync
- Weather/soil sensor integrations
- Docker/Kubernetes manifests and CI/CD

## Troubleshooting

- 401s: login or signup to obtain a token first
- Port conflicts: stop other processes or change ports
- Vite 500 import errors: hard refresh or restart `npm run dev`

## License

MIT (demo). Replace with your organization’s license if needed.
