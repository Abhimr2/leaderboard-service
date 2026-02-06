import { listScores } from "./leaderboardStore";

/**
 * Lightweight checks (no full test runner).
 * Some checks are static reminders; others validate assumptions.
 */
export function checkApiContract(): Array<{ name: string; ok: boolean }> {
  const checks: Array<{ name: string; ok: boolean }> = [];

  // Reminder checks (these will flip when students implement TODOs; see scripts/runChecks.mjs)
  checks.push({ name: "POST /api/scores is implemented (no 501/Not implemented)", ok: false });
  checks.push({ name: "GET /api/scores supports ?limit=10 and returns sorted results", ok: false });

  // A sanity check that seed data contains multiple scores (so sorting matters).
  const seed = listScores();
  checks.push({ name: "Seed data includes multiple scores", ok: seed.length >= 3 });

  return checks;
}
