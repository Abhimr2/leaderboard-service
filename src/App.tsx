import React, { useEffect, useMemo, useState } from "react";
import { fetchScores, postScore, type Score } from "./api";
import { runBrowserChecks } from "./checks";

export function App() {
  const [limit, setLimit] = useState(10);
  const [scores, setScores] = useState<Score[]>([]);
  const [name, setName] = useState("");
  const [score, setScore] = useState<number>(0);
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const checks = useMemo(() => runBrowserChecks(), []);

  async function refresh() {
    setLoading(true);
    setStatus("");
    try {
      const data = await fetchScores(limit);
      setScores(data);
    } catch (e: any) {
      setStatus(e?.message ?? "Failed to load scores");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("");
    try {
      await postScore({ name: name.trim(), score: Number(score) });
      setName("");
      setScore(0);
      await refresh();
      setStatus("Saved ✅");
    } catch (e: any) {
      setStatus(e?.message ?? "Failed to save");
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Leaderboard Service</h1>
        <p style={styles.subtitle}>
          React viewer + Express API (mounted at <code>/api</code>). Your TODOs are in{" "}
          <code>server/leaderboardRouter.ts</code>.
        </p>

        <section style={styles.section}>
          <h2 style={styles.h2}>Add a score</h2>
          <form onSubmit={onSubmit} style={styles.form}>
            <label style={styles.label}>
              Name
              <input
                style={styles.input}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan"
                maxLength={20}
              />
            </label>

            <label style={styles.label}>
              Score
              <input
                style={styles.input}
                type="number"
                value={score}
                onChange={(e) => setScore(Number(e.target.value))}
                min={0}
                max={9999}
              />
            </label>

            <button style={styles.primaryBtn} type="submit">
              Submit
            </button>
          </form>

          <div style={styles.row}>
            <label style={{ ...styles.label, marginBottom: 0 }}>
              Show top
              <select
                style={styles.select}
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value))}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
              </select>
            </label>

            <button style={styles.secondaryBtn} onClick={refresh} disabled={loading}>
              {loading ? "Loading…" : "Refresh"}
            </button>
          </div>

          {status ? <p style={styles.status}>{status}</p> : null}
        </section>

        <section style={styles.section}>
          <h2 style={styles.h2}>Top Scores</h2>
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>#</th>
                  <th style={styles.th}>Name</th>
                  <th style={styles.thRight}>Score</th>
                  <th style={styles.th}>When</th>
                </tr>
              </thead>
              <tbody>
                {scores.map((s, i) => (
                  <tr key={s.id}>
                    <td style={styles.td}>{i + 1}</td>
                    <td style={styles.td}>{s.name}</td>
                    <td style={styles.tdRight}>{s.score}</td>
                    <td style={styles.td}>{new Date(s.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
                {!scores.length ? (
                  <tr>
                    <td style={styles.td} colSpan={4}>
                      No scores yet — add one!
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.h2}>Quick Checks</h2>
          <p style={styles.small}>
            These checks will fail until you complete the TODOs. You can also run{" "}
            <code>npm run check</code>.
          </p>
          <ul style={styles.checkList}>
            {checks.map((c) => (
              <li key={c.name} style={styles.checkItem}>
                <span>{c.ok ? "✅" : "❌"}</span> <span>{c.name}</span>
              </li>
            ))}
          </ul>
        </section>

        <p style={styles.footer}>
          Required workflow: create a branch → commit → open a PR to <code>main</code>.
        </p>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    padding: 24,
    background: "#F9FAFB",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "100%",
    maxWidth: 720,
    background: "white",
    border: "1px solid #E5E7EB",
    borderRadius: 16,
    padding: 20,
    boxShadow: "0 10px 24px rgba(0,0,0,0.06)",
  },
  title: { margin: 0, fontSize: 22, color: "#111827" },
  subtitle: { marginTop: 8, color: "#4B5563", lineHeight: 1.4 },
  section: { marginTop: 18, paddingTop: 14, borderTop: "1px solid #E5E7EB" },
  h2: { margin: 0, fontSize: 14, color: "#111827" },
  form: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr auto",
    gap: 10,
    marginTop: 10,
    alignItems: "end",
  },
  label: { display: "grid", gap: 6, color: "#374151", fontWeight: 600, fontSize: 12 },
  input: { padding: "10px 12px", border: "1px solid #D1D5DB", borderRadius: 10, fontSize: 14 },
  select: {
    marginLeft: 10,
    padding: "8px 10px",
    border: "1px solid #D1D5DB",
    borderRadius: 10,
    fontSize: 14,
  },
  row: { display: "flex", gap: 10, alignItems: "center", marginTop: 12, justifyContent: "space-between" },
  primaryBtn: {
    padding: "12px 14px",
    borderRadius: 12,
    border: 0,
    background: "#3A8DFF",
    color: "white",
    fontWeight: 800,
    cursor: "pointer",
  },
  secondaryBtn: {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid #E5E7EB",
    background: "#F3F4F6",
    fontWeight: 700,
    cursor: "pointer",
  },
  status: { marginTop: 10, color: "#111827" },
  tableWrap: { overflowX: "auto", marginTop: 10 },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", padding: "10px 8px", borderBottom: "1px solid #E5E7EB", color: "#374151", fontSize: 12 },
  thRight: { textAlign: "right", padding: "10px 8px", borderBottom: "1px solid #E5E7EB", color: "#374151", fontSize: 12 },
  td: { padding: "10px 8px", borderBottom: "1px solid #F3F4F6", color: "#111827", fontSize: 13 },
  tdRight: { padding: "10px 8px", borderBottom: "1px solid #F3F4F6", color: "#111827", fontSize: 13, textAlign: "right" },
  small: { color: "#4B5563", fontSize: 12, marginTop: 8 },
  checkList: { margin: "10px 0 0", paddingLeft: 18 },
  checkItem: { display: "flex", gap: 8, alignItems: "center", marginTop: 6, color: "#111827" },
  footer: { marginTop: 14, color: "#6B7280", fontSize: 12, textAlign: "center" },
};
