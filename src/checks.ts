import { checkApiContract } from "../server/checkApiContract";

/**
 * Browser-friendly checks.
 * These are simple guardrails so you can see progress.
 */
export function runBrowserChecks(): Array<{ name: string; ok: boolean }> {
  return checkApiContract();
}
