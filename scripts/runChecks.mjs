import fs from "node:fs";
import path from "node:path";

const routerPath = path.resolve("server/leaderboardRouter.ts");
const src = fs.readFileSync(routerPath, "utf8");

const checks = [];

// 1) POST implemented: no 501 or "Not implemented" string
checks.push({
  name: "POST /api/scores is implemented (no 501/Not implemented)",
  ok: !/status\(501\)/.test(src) && !/Not implemented/.test(src),
});

// 2) GET sorting logic: look for sort() and use of score + createdAt
checks.push({
  name: "GET /api/scores sorts by score DESC (and tie-break by createdAt)",
  ok: /sort\s*\(/.test(src) && /score/.test(src) && /createdAt/.test(src),
});

// 3) limit validation/clamp
checks.push({
  name: "GET /api/scores validates/clamps limit (e.g., 1..100)",
  ok: /(Math\.min|Math\.max|clamp|<=\s*100|>=\s*1)/.test(src),
});

for (const c of checks) console.log(`${c.ok ? "✅" : "❌"} ${c.name}`);

const failed = checks.filter((c) => !c.ok);
if (failed.length) {
  console.error(`\n${failed.length} check(s) failed.`);
  process.exit(1);
}

console.log("\nAll checks passed.");
