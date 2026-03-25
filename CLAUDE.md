# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

- **Backend**: ASP.NET Core 9 Web API (C#) — `backend/Webshop.Api/`
- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS v4 — `frontend/`

## Commands

### Backend
```bash
cd backend
dotnet build
dotnet run --project Webshop.Api   # http://localhost:5037
```

### Frontend
```bash
cd frontend
npm run dev      # http://localhost:5200
npm run build
npm run lint
```

## Architecture

### Backend (`backend/Webshop.Api/`)

- `Controllers/AuthController.cs` — Google OAuth flow (`/api/auth/google/login`, `/callback`, `/me`, `/logout`)
- `Controllers/ProductsController.cs` — product listing with optional category filter
- `Models/` — `User`, `Product`
- Authentication: cookie-based via `Microsoft.AspNetCore.Authentication.Google` + `.Cookies`

### Frontend (`frontend/src/`)

- `pages/` — `Home`, `Products`, `About`, `Login`, `Signup`
- `components/` — `Navbar`, `Layout`, `ProductCard`
- `hooks/useAuth.ts` — fetches `/api/auth/me`, returns `{ user, loading }`
- `api/products.ts` — typed fetch wrapper for products API
- `types/index.ts` — shared `User` and `Product` interfaces

Vite proxies `/api/*` to `http://localhost:5037`. Auth cookies are forwarded through the proxy.

## Google Auth Flow

1. User clicks "Continue with Google" → browser navigates to `http://localhost:5037/api/auth/google/login`
2. Backend redirects to Google consent screen
3. Google redirects to `/api/auth/google/callback` (ASP.NET middleware)
4. Backend calls `/api/auth/google/complete`, sets auth cookie, redirects to frontend
5. `useAuth` hook picks up the session via `/api/auth/me`

Credentials go in `backend/Webshop.Api/appsettings.Development.json` (gitignored):
```json
{ "Google": { "ClientId": "...", "ClientSecret": "..." } }
```
Register your app at console.cloud.google.com. Authorised redirect URI: `http://localhost:5037/api/auth/google/callback`

## After Each Significant Change

Start servers automatically, then tell the user to open **http://localhost:5200**:

```bash
# Kill stale instances
powershell -Command "Get-Process -Name 'Webshop.Api' -ErrorAction SilentlyContinue | Stop-Process -Force"

# Backend
cd backend && dotnet run --project Webshop.Api &

# Frontend
cd frontend && npm run dev &
```

## Git Workflow

- Never commit directly to `main` — always use a feature branch.
- Create a pull request for every change. Wait for user approval, then merge.
- Branch naming: `feature/<short-description>`, `fix/<short-description>`
- Remote: `https://github.com/devonamat-web/Webshop.git`
