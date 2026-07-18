# ArguAI — AI Debate Partner

Full-stack app where users debate an AI opponent that takes the opposing stance, scores every argument (logic, evidence, clarity, persuasiveness), flags logical fallacies, and tracks improvement over time.

## Stack

- **Frontend:** React + Vite + TypeScript + Tailwind CSS + Recharts
- **Backend:** Node.js + Express + TypeScript
- **Database:** PostgreSQL + Prisma ORM
- **AI:** Anthropic Claude API (server-side only)
- **Auth:** JWT + bcrypt

## Project structure

```
arguai/
├── backend/   # Express API, Prisma schema, AI engine
└── frontend/  # React SPA
```

## Setup

### 1. Database

Create a PostgreSQL database (locally or via a managed provider like Railway/Supabase/Neon).

### 2. Backend

```bash
cd backend
cp .env.example .env   # fill in DATABASE_URL, JWT_SECRET, ANTHROPIC_API_KEY
npm install
npm run prisma:migrate
npm run dev             # http://localhost:4000
```

### 3. Frontend

```bash
cd frontend
cp .env.example .env   # set VITE_API_URL if backend isn't on localhost:4000
npm install
npm run dev             # http://localhost:5173
```

## How the AI debate engine works

- Each debate stores: topic, user stance, AI stance (auto-assigned as the opposite), personality, and difficulty.
- A system prompt is built once per debate combining persona + difficulty + stance rules (`backend/src/ai/promptBuilder.ts`), instructing the model to never abandon its assigned stance.
- Every user turn triggers **one** AI call that returns structured JSON: counterargument, 4-axis scores, detected fallacies, and one improvement tip — minimizing token cost vs. multiple calls per turn.
- Responses are persisted transactionally (`messages`, `argument_scores`, `fallacies` in one Prisma transaction).
- Stats are computed on read via SQL aggregation (`backend/src/modules/stats`), avoiding duplicated/stale derived data.

## Deployment

- **Frontend:** Vercel (point to `frontend/`, set `VITE_API_URL` to your backend URL).
- **Backend + DB:** Railway / Render / Fly.io — provision Postgres, set env vars from `.env.example`, run `npm run prisma:deploy` then `npm run build && npm start`.

## API summary

| Method | Route | Description |
|---|---|---|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Get JWT |
| GET | /api/auth/me | Current user |
| POST | /api/debates | Start debate (returns AI opening) |
| GET | /api/debates | List user's debates |
| GET | /api/debates/:id | Debate + full transcript |
| PATCH | /api/debates/:id/end | Mark completed |
| DELETE | /api/debates/:id | Delete debate |
| POST | /api/debates/:id/messages | Submit argument → AI turn |
| GET | /api/stats/overview | Totals + average scores |
| GET | /api/stats/fallacies | Most common fallacies |
| GET | /api/stats/progress | Score trend over time |
