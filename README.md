# ArguAI — AI Debate Partner

ArguAI is a full-stack web application where users debate against an AI opponent that takes the opposing side, scores every argument in real time, flags logical fallacies, and tracks improvement over time.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=nodedotjs)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18+-4169E1?style=flat-square&logo=postgresql)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?style=flat-square&logo=tailwindcss)

---

## Features

- **Debate any topic** — enter a topic, pick your stance, and the AI automatically takes the opposing side
- **4 AI personalities** — Professor, Lawyer, Devil's Advocate, or Socratic Teacher, each with a distinct debate style
- **3 difficulty levels** — Beginner, Intermediate, or Expert
- **Real-time argument scoring** — every argument you make is scored across Logic, Evidence, Clarity, and Persuasiveness (0–10)
- **Logical fallacy detection** — the AI flags fallacies in your arguments with click-to-expand explanations
- **Improvement suggestions** — one actionable tip after every argument
- **Debate history** — all debates are saved and reviewable in the sidebar
- **Stats dashboard** — track your average scores, most common fallacies, and progress over time with charts
- **JWT authentication** — secure accounts with bcrypt password hashing

---

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, TypeScript, Tailwind CSS, Recharts |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL, Prisma ORM |
| AI | NVIDIA NIM API (OpenAI-compatible) / Anthropic Claude |
| Auth | JWT, bcrypt |
| Deployment | Vercel (frontend), Railway/Render (backend + DB) |

---

## Project structure

```
arguai/
├── backend/
│   ├── src/
│   │   ├── ai/              # Prompt builder, response parser, AI client
│   │   ├── config/          # Environment variables, Prisma singleton
│   │   ├── middleware/       # JWT auth, error handler, request validation
│   │   ├── modules/
│   │   │   ├── auth/        # Register, login, JWT
│   │   │   ├── debates/     # Create, list, get, end, delete debates
│   │   │   ├── messages/    # Submit argument → AI response
│   │   │   └── stats/       # Overview, fallacy breakdown, progress over time
│   │   └── utils/           # ApiError, asyncHandler, jwt, password
│   └── prisma/
│       └── schema.prisma    # User, Debate, Message, ArgumentScore, Fallacy
│
└── frontend/
    └── src/
        ├── api/             # Axios client + typed API functions
        ├── components/
        │   ├── chat/        # ChatBubble, ScoreCard, FallacyTag, TypingIndicator
        │   ├── dashboard/   # StatCard, FallacyChart, ProgressChart
        │   └── layout/      # Sidebar, Navbar, AppLayout, ProtectedRoute
        ├── context/         # AuthContext
        ├── hooks/           # useAuth, useDebate, useStats
        └── pages/           # Login, Register, NewDebate, DebateRoom, Dashboard, Profile
```

---

## Getting started locally

### Prerequisites
- Node.js 18+
- PostgreSQL 15+
- NVIDIA NIM API key — [build.nvidia.com](https://build.nvidia.com) (free tier available)

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/arguai.git
cd arguai
```

### 2. Backend setup

```bash
cd backend
cp .env.example .env
```

Fill in `.env`:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/arguai?schema=public"
JWT_SECRET="your-long-random-secret"
ANTHROPIC_API_KEY="nvapi-your-nvidia-key-here"
AI_MODEL="meta/llama-3.1-70b-instruct"
NVIDIA_BASE_URL="https://integrate.api.nvidia.com/v1"
```

Then:

```bash
npm install
npx prisma migrate dev --name init
npm run dev
```

Backend runs on `http://localhost:4000`.

### 3. Frontend setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` — open it in your browser and register an account.

---

## How the AI debate engine works

1. When a debate is created, a **system prompt** is built combining the AI's assigned stance, persona description, and difficulty calibration — reused every turn, not regenerated.
2. Each user turn triggers **one AI call** returning a structured JSON object: counterargument, 4-axis scores, detected fallacies, and an improvement tip — minimising API costs vs. multiple calls per metric.
3. The response is parsed, validated, and persisted in a **single Prisma transaction** (user message + scores + fallacies + AI message).
4. Stats are computed via **SQL aggregation on read** — no duplicated derived data stored.

---

## API reference

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Get JWT |
| GET | `/api/auth/me` | Current user |
| POST | `/api/debates` | Start debate (returns AI opening statement) |
| GET | `/api/debates` | List user's debates |
| GET | `/api/debates/:id` | Full debate + transcript |
| PATCH | `/api/debates/:id/end` | Mark completed |
| DELETE | `/api/debates/:id` | Delete debate |
| POST | `/api/debates/:id/messages` | Submit argument → AI turn |
| GET | `/api/stats/overview` | Totals + average scores |
| GET | `/api/stats/fallacies` | Most common fallacies |
| GET | `/api/stats/progress` | Score trend over time |

---

## Deployment

**Frontend → Vercel**
- Import the `frontend/` folder
- Set environment variable: `VITE_API_URL=https://your-backend-url.com/api`

**Backend + DB → Railway or Render**
- Provision a PostgreSQL database
- Set all variables from `.env.example`
- Build command: `npm run build`
- Start command: `npm start`
- Run `npx prisma migrate deploy` after first deploy

---

## Screenshots

> Add screenshots of the debate room, score cards, and dashboard here.

---

## License

MIT
