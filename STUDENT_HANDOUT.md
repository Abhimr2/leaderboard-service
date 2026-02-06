# Student Handout — Leaderboard Service

You’ll make a small change to an API and confirm the React UI works. This is designed to be doable in a few hours.

## What you’re building
A simple leaderboard:
- The browser shows a list of top scores
- You can submit a new score
- The backend stores scores in memory (no database)

## Start here
1. Open the repo in CodeSandbox.
2. Start the app (usually auto-starts). If not:
   - `npm install`
   - `npm run dev`
3. Open the preview URL. Locally, it runs on `http://localhost:3000`.

## Where to edit
Most of your work will be in:
- `server/leaderboardRouter.ts`

## Your tasks (plain English)

### 1) GET scores
When the UI loads, it calls:
`GET /api/scores?limit=10`

You need to make it:
- Sort scores from highest → lowest
- If two scores tie, show the newest first
- Return only the top `limit` scores
- Make sure `limit` is reasonable (example clamp: 1..100)

### 2) POST a score
When you submit the form, it calls:
`POST /api/scores` with `{ name, score }`

You need to:
- Validate the input (name length and score range)
- Return a 400 error if it’s invalid
- If it’s valid, create a new score row and return it

## Git workflow (required)
1. Create a branch: `feature/<your-name>`
2. Commit your changes with a clear message
3. Open a Pull Request to `main`
4. Include in the PR:
   - what you changed
   - anything tricky
   - a screenshot showing it works

Tip: You can run `npm run check` to verify your code.
