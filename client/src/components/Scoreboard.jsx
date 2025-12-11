import { useMemo } from "react";
import { StatCard } from "./StatCard";

export function Scoreboard({ score, moves, streak, seconds }) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  const stats = useMemo(
    () => [
      { emoji: "⚡", label: "Score",  value: score },
      { emoji: "🎯", label: "Moves",  value: moves },
      { emoji: "🔥", label: "Streak", value: streak },
      { emoji: "⏱",  label: "Time",   value: `${mins}:${secs}` },
    ],
    [score, moves, streak, mins, secs]
  );

  return (
    <div className="scoreboard">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}
