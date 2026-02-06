# Leaderboard Service (Node/Express + React) — Take‑Home Template

This repo is intentionally **almost** done. Your task is to implement missing API logic and verify the UI works.

## What you’ll practice
- Following instructions
- Basic API work (Express)
- Data handling: arrays, sorting, and query params
- Git workflow: branch → commit → pull request

## Run (CodeSandbox)
1. Import this repository into CodeSandbox.
2. It should auto-install and run.
3. If it doesn’t start, run:
   - `npm install`
   - `npm run dev`

The app runs on: `http://localhost:3000` (or CodeSandbox preview URL)

## Your tasks
Complete TODOs in:
- `server/leaderboardRouter.ts`

### Required behavior
1) `GET /api/scores?limit=10`
- Default `limit` to 10
- Validate/clamp `limit` (recommended: 1..100)
- Return top scores sorted by:
  - `score` descending
  - tie-break by `createdAt` descending
- Return **only** up to `limit` rows

2) `POST /api/scores`
- Accept JSON body: `{ name, score }`
- Validate:
  - `name`: required, trimmed, 2..20 chars
  - `score`: required, integer, 0..9999
- On validation error: return `400` with a helpful message
- On success: create and return:
  `{ id, name, score, createdAt }`

## Quick Checks
- The UI shows quick checks.
- You can also run: `npm run check`

## Required Git workflow
1. Create a new branch named `feature/<your-name>` (example: `feature/jordan`)
2. Commit your changes with a clear message.
3. Open a Pull Request (PR) back to `main`.
4. In the PR description, include:
   - What you changed
   - Anything that was tricky
   - A screenshot of the checks showing ✅
