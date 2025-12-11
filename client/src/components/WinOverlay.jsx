import { useMemo } from "react";
import { RATING_THRESHOLDS } from "../constants";
import { StatCard } from "./StatCard";
import { Button } from "./Button";

export function WinOverlay({ score, moves, seconds, bestStreak, onReplay, onLeaderboard }) {
  const rating = useMemo(() => {
    if (moves <= RATING_THRESHOLDS.LEGENDARY) return { stars: 3, label: "Legendary!" };
    if (moves <= RATING_THRESHOLDS.BRILLIANT)  return { stars: 2, label: "Brilliant!" };
    return                                             { stars: 1, label: "Not bad!"   };
  }, [moves]);

  const stats = useMemo(
    () => [
      { emoji: "🏆", label: "Score",       value: `${score} pts` },
      { emoji: "🎯", label: "Moves",       value: moves },
      { emoji: "🔥", label: "Best Streak", value: `×${bestStreak}` },
      { emoji: "⏱",  label: "Time",        value: `${Math.floor(seconds / 60)}m ${seconds % 60}s` },
    ],
    [score, moves, bestStreak, seconds]
  );

  return (
    <div className="win-overlay" role="dialog" aria-modal="true">
      <div className="win-card">
        <div className="win-stars">
          {"★".repeat(rating.stars)}{"☆".repeat(3 - rating.stars)}
        </div>
        <h2 className="win-title">{rating.label}</h2>
        <p className="win-sub">You matched all 8 pairs!</p>

        <div className="win-stats">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        <div className="win-actions">
          <Button onClick={onReplay}>▶ Play Again</Button>
          <Button variant="ghost" onClick={onLeaderboard}>🏆 Leaderboard</Button>
        </div>
      </div>
    </div>
  );
}
