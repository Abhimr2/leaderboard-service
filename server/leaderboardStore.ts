export type ScoreRow = {
  id: string;
  name: string;
  score: number;
  createdAt: string; // ISO
};

const seed: ScoreRow[] = [
  { id: "a1", name: "Avery", score: 120, createdAt: new Date(Date.now() - 3600_000).toISOString() },
  { id: "b2", name: "Jordan", score: 250, createdAt: new Date(Date.now() - 7200_000).toISOString() },
  { id: "c3", name: "Casey", score: 200, createdAt: new Date(Date.now() - 1800_000).toISOString() },
];

let rows: ScoreRow[] = [...seed];

export function listScores(): ScoreRow[] {
  return rows;
}

export function addScore(row: ScoreRow): void {
  rows = [row, ...rows];
}

export function resetScores(): void {
  rows = [...seed];
}
