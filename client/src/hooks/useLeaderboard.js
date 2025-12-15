import { useState, useCallback } from "react";
import { API_BASE } from "../constants";

/**
 * useLeaderboard — fetches global scores from MongoDB via the Express API.
 * Also exposes saveScore() which posts a new score (requires auth token).
 */
export function useLeaderboard() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ── Fetch global leaderboard ────────────────────────────────────────────────
  const fetchLeaderboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/leaderboard?limit=10`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setEntries(data.scores);
    } catch (err) {
      setError(err.message || "Failed to load leaderboard");
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Save a new score (called on win) ────────────────────────────────────────
  const saveScore = useCallback(async (scoreData, token) => {
    if (!token) return; // Not logged in — skip saving
    try {
      const res = await fetch(`${API_BASE}/leaderboard`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(scoreData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      return data.score;
    } catch (err) {
      console.error("Failed to save score:", err.message);
    }
  }, []);

  return { entries, loading, error, fetchLeaderboard, saveScore };
}
