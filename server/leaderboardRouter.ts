import { Router } from "express";
import { Router } from "express";
import { addScore, listScores } from "./leaderboardStore";

export function createLeaderboardRouter() {
  const router = Router();

  /**
   * GET /api/scores?limit=10
   *
   * TODO #1
   * Implement:
   * - Read `limit` from query string (default 10)
   * - Validate/clamp `limit` (recommended: 1..100)
   * - Return the top scores sorted by:
   *    1) score DESC (highest first)
   *    2) createdAt DESC (newest first) when scores tie
   * - Return ONLY up to `limit` rows
   */
  router.get("/scores", (req, res) => {
    let limit = Number(req.query.limit ?? 10);
    if (isNaN(limit)) limit = 10;
    limit = Math.min(Math.max(Math.floor(limit), 1), 100);

    const rows = listScores()
      .sort((a, b) => b.score - a.score || new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);

    res.json(rows);
  });

  /**
   * POST /api/scores
   * body: { name: string, score: number }
   *
   * TODO #2
   * Implement:
   * - Validate input:
   *    - name: required, trimmed, 2..20 chars
   *    - score: required, integer, 0..9999
   * - On validation error, respond 400 with a helpful message
   * - On success, create a new row:
   *    { id, name, score, createdAt }
   * - Add it to the store and return the created row
   */
  router.post("/scores", (req, res) => {
    const { name, score } = req.body;
    const trimmed = (name ?? "").trim();

    if (trimmed.length < 2 || trimmed.length > 20)
      return res.status(400).json({ error: "Name must be between 2 and 20 characters" });

    if (!Number.isInteger(score) || score < 0 || score > 9999)
      return res.status(400).json({ error: "Score must be a whole number between 0 and 9999" });

    const row = addScore({ name: trimmed, score });
    res.status(201).json(row);
  });

  return router;
}