import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLeaderboard } from "../hooks/useLeaderboard";
import { Header } from "../components/Header";
import { Button } from "../components/Button";

const MEDAL = ["🥇", "🥈", "🥉", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟"];

export default function LeaderboardPage() {
  const navigate = useNavigate();
  const { entries, loading, error, fetchLeaderboard } = useLeaderboard();

  // Fetch scores when page mounts
  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  return (
    <div className="app">
      <Header />
      <div className="lb-page">
        <h1 className="lb-title">🏆 Global Leaderboard</h1>
        <p className="lb-sub">Top 10 scores from all players</p>

        {/* Loading state */}
        {loading && (
          <div className="lb-loading">
            <span className="lb-loading-icon">⏳</span>
            <p>Loading scores...</p>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="lb-error">
            <p>⚠️ {error}</p>
            <Button variant="ghost" onClick={fetchLeaderboard}>Retry</Button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && entries.length === 0 && (
          <div className="lb-empty">
            <span className="lb-empty-icon">🎮</span>
            <p>No scores yet — be the first!</p>
            <Button onClick={() => navigate("/game")}>Play Now</Button>
          </div>
        )}

        {/* Scores list */}
        {!loading && entries.length > 0 && (
          <>
            <div className="lb-list">
              {entries.map((entry, i) => (
                <div key={entry._id} className={`lb-row ${i === 0 ? "lb-row--gold" : ""}`}>
                  <span className="lb-medal">{MEDAL[i]}</span>

                  <div className="lb-info">
                    <div className="lb-player">
                      {entry.user?.username || "Anonymous"}
                    </div>
                    <div className="lb-score">{entry.score} pts</div>
                    <div className="lb-meta">
                      {"★".repeat(entry.stars)}{"☆".repeat(3 - entry.stars)}
                      &nbsp;·&nbsp;{entry.moves} moves
                      &nbsp;·&nbsp;{Math.floor(entry.seconds / 60)}m {entry.seconds % 60}s
                    </div>
                  </div>

                  <div className="lb-date">
                    {new Date(entry.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="lb-actions">
              <Button onClick={() => navigate("/game")}>▶ Play Again</Button>
              <Button variant="ghost" onClick={fetchLeaderboard}>↺ Refresh</Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
