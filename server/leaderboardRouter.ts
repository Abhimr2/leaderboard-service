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
    const limit = Number(req.query.limit ?? 10);

    // TODO: replace placeholder implementation (no sorting, no limit validation)
    const rows = listScores().slice(0, limit);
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
    // TODO: replace placeholder implementation
    res.status(501).send("Not implemented. Complete TODO #2 in server/leaderboardRouter.ts");
  });

  return router;
}
