import { useState, useEffect, useRef } from "react";

export function StreakBadge({ streak }) {
  const [animate, setAnimate] = useState(false);
  const prevStreak = useRef(streak);

  useEffect(() => {
    if (streak > prevStreak.current && streak >= 2) {
      setAnimate(true);
      const t = setTimeout(() => setAnimate(false), 600);
      prevStreak.current = streak;
      return () => clearTimeout(t);
    }
    prevStreak.current = streak;
  }, [streak]);

  if (streak < 2) return null;

  return (
    <div className={`streak-badge ${animate ? "pop" : ""}`}>
      🔥 ×{streak} Combo!
    </div>
  );
}
