# CareAccess AI

An AI-powered healthcare assistance, symptom information, personal health history, and accessibility navigation platform built with **React + Vite**, **Node.js + Express**, and **MongoDB + Mongoose**.

> **Important Disclaimer:** CareAccess AI provides general educational health information and personal organization tools only. It is **not** a medical device, clinician, diagnostic tool, or HIPAA/GDPR-certified medical record system. In a medical emergency, call your local emergency services or visit the nearest emergency department immediately.

---

## Project Structure

- `src/` — React 19 + Vite frontend (`react-router-dom`, `lucide-react`, centralized API client, responsive dashboard & public landing page)
- `server/` — Node.js + Express REST API + Mongoose models + security middleware + automated integration tests

---

## Local Setup

### 1. Install Dependencies

```bash
npm install
npm --prefix server install
```

### 2. Configure Environment Variables

Copy the example environment files and fill in your values:

```bash
cp .env.example .env
cp server/.env.example server/.env
```

Key `server/.env` variables:
- `PORT=5001`
- `MONGODB_URI=mongodb://127.0.0.1:27017/careaccess_ai` (or your MongoDB Atlas URI)
- `USE_IN_MEMORY_DB=false` (set to `true` only for temporary local demos if no `mongod` is installed)
- `JWT_SECRET=<strong-random-secret>`
- `CLIENT_URL=http://localhost:5173`
- `GEMINI_API_KEY=` or `OPENAI_API_KEY=` (optional; without an API key, the AI Health Assistant runs transparently in **Demo Educational Mode**)

### 3. Run Locally

Run both frontend and backend together:

```bash
npm run dev:full
```

Or run them separately:

```bash
# Terminal 1 (Backend API on http://localhost:5001)
npm run dev:server

# Terminal 2 (Frontend Vite dev server on http://localhost:5173)
npm run dev
```

### 4. Verify & Test

```bash
npm run test:server
npm run lint
npm run build
```

---

## Key API Endpoints

- `GET /api/healthz` — Server, MongoDB, and AI mode health check
- `POST /api/auth/register` — Register user (hashed password + HttpOnly cookie)
- `POST /api/auth/login` — Login (`rememberMe` supported)
- `GET /api/auth/me` — Current authenticated user
- `POST /api/auth/logout` — Clear session cookie
- `GET/PUT /api/users/profile` — Read/update user profile & accessibility preferences
- `PUT /api/users/change-password` — Change password
- `GET /api/users/dashboard` — Dashboard summary counts & recent items
- `GET/POST/DELETE /api/ai/*` — AI Health Assistant chat, history, and clear
- `GET/POST/DELETE /api/symptoms/*` — Symptom catalog, educational analysis, and history
- `GET/POST/PUT/DELETE /api/health/*` — Personal health records CRUD
- `GET /api/resources` & `GET /api/resources/:id` — Health education articles

---

## Deployment Guide

### Backend (Render / Railway / Fly.io)
1. Deploy the `server/` directory (`npm install`, `npm start`).
2. Set `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL=https://your-frontend-domain.com`, and optionally `GEMINI_API_KEY` or `OPENAI_API_KEY`.
3. Verify `GET /api/healthz` returns `200 OK`.

### Frontend (Vercel / Netlify)
1. Build command: `npm run build`, output directory: `dist`.
2. Set `VITE_API_URL=https://your-backend-domain.com/api`.
3. Configure SPA rewrites so all client routes serve `index.html`.
