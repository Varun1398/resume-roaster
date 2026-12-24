# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Roastly: upload a PDF/DOCX resume, get an AI-generated roast plus an "AI Replacement Score" (0–10). The repo holds three separate apps, each with its own dependencies and no shared root tooling:

- `frontend/` — React 19 + Vite + TypeScript, MUI + Tailwind 4, React Query, Zustand, react-router.
- `backend/` — FastAPI (Python) service for resume upload, parsing, roasting and roast lookup. Uses SQLAlchemy + Alembic on PostgreSQL (Neon).
- `backend/nestjs-backend/backend/` — NestJS 12 (ESM) service for auth (JWT access + refresh), users and roasts, using Prisma 7 on PostgreSQL. It has its own nested `.git` directory. It is currently untracked in the outer repo.

## Commands

Frontend (`cd frontend`):
- `npm run dev` — Vite dev server on http://localhost:5173
- `npm run build`, `npm run lint` (eslint). There is no test runner.

FastAPI backend (`cd backend`, venv at `backend/.venv`):
- `pip install -r requirements.txt`
- `uvicorn app.main:app --reload` — http://localhost:8000
- `alembic upgrade head` — apply migrations
- Required `.env`: `DATABASE_URL`, `OPENAI_API_KEY`, `GROQ_API_KEY`, `GEMINI_API_KEY`, `AI_PROVIDER_ORDER` (e.g. `groq,gemini,openai`)

NestJS backend (`cd backend/nestjs-backend/backend`):
- `npm run start:dev` (watch mode, http://localhost:3000, global prefix `/api`), `npm run build`, `npm run lint` (oxlint, type-aware), `npm run format`
- `npm test` (Vitest unit tests, `*.spec.ts` beside the code), `npm run test:e2e`
- Run a single test: `npx vitest run src/roasts/roasts.service.spec.ts` (add `-t "<name>"` to filter by test name)
- Because the project is ESM: relative imports end in `.js`, there is no `__dirname` (use `import.meta.dirname`), and mocks use `vi.fn()`, not `jest.fn()`. See its `AGENTS.md`.

## Architecture

**Two backends, two roles.** The frontend talks to both through separate axios instances in `frontend/src/assets/Api/Client.ts`:
- `apiClient` / `refreshClient` → NestJS at `http://localhost:3000/api/` (auth). `apiClient` attaches the Bearer token from the Zustand store. A response interceptor handles 401s: it shares one in-flight `refresh()` promise, retries the original request once (`_retry`), and logs out if the refresh fails.
- `roastClient` → FastAPI at `http://localhost:8000` (upload and roast fetch).
- The base URLs are hardcoded to localhost in `Client.ts`. Update them there for deployed environments. The frontend `.env` defines `VITE_API_URL`, but `Client.ts` doesn't read it.
- The FastAPI CORS allowlist is in `backend/app/main.py`. The NestJS one is in `src/main.ts` (localhost:5173 only).

**Roast pipeline (FastAPI)**, in `backend/app/routes/resumeRoutes.py` (`POST /resume/upload`):
1. Validate extension (.pdf/.docx) and size (5 MB).
2. Hash the file bytes (`utils/hash_utils.py`). If a `Roast` with the same `resume_hash` exists, return its id immediately with `cached: true`, so the same file is never re-roasted.
3. `textExtractor` → `resumeParser.parsedResume` (LLM extracts structured resume) → `agent.roaster` (LLM produces the `RoastOutput` pydantic schema: score, status, summary, survival tip, per-skill categories) → `saveRoastMeta`.
4. The frontend then fetches the roast by id (`routes/fetchById.py`; recent roasts and count are in `fetchCountAndRecentRoast.py`).

**AI provider fallback.** `backend/app/aiClients/Client.py::generate_response` tries providers in the order given by `AI_PROVIDER_ORDER` and moves to the next on any exception. It raises only if all fail. Each provider module (`GrokClient` is the Groq client, plus `GeminiClient` and `OpenAiClient`) exposes `parse_with_*(system_prompt, user_prompt, output_format)`. A new provider must be registered in the `PROVIDERS` dict. The system prompts demand JSON-only output matching the pydantic model's JSON schema.

**Frontend state.** One Zustand store (`frontend/src/app/roastlyStore.ts`) holds theme and auth. Only `mode` is persisted. The access token lives in memory only, so `AuthInitializer` restores the session on load through the refresh-cookie flow (`isInitializing` gates rendering). Server data goes through React Query hooks in `src/assets/Hooks/` (the `assets/` folder holds hooks, API utilities and theme context, not just static assets).

## Notes

- `frontend/.env`, `backend/.env` and the NestJS `.env` exist locally and are gitignored. Don't print their contents.
- The README's project-structure tree is out of date (it lists `agents/` and `ai/`; the real dirs are `aiClients/` and `services/`).
