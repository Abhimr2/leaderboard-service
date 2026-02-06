export type Score = {
  id: string;
  name: string;
  score: number;
  createdAt: string; // ISO
};

export async function fetchScores(limit = 10): Promise<Score[]> {
  const res = await fetch(`/api/scores?limit=${encodeURIComponent(String(limit))}`);
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
  return res.json();
}

export async function postScore(input: { name: string; score: number }): Promise<Score> {
  const res = await fetch(`/api/scores`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(`POST failed: ${res.status} ${msg}`.trim());
  }

  return res.json();
}
