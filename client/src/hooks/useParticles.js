import { useState, useCallback } from "react";

const COLORS = ["#f9a8d4", "#a78bfa", "#6ee7b7", "#fcd34d"];
const COUNT = 8;
const LIFETIME = 700;

export function useParticles() {
  const [particles, setParticles] = useState([]);

  const spawnParticles = useCallback((x, y) => {
    const burst = Array.from({ length: COUNT }, (_, i) => ({
      id: Date.now() + i,
      x,
      y,
      angle: (i / COUNT) * 360,
      color: COLORS[i % COLORS.length],
    }));
    setParticles((p) => [...p, ...burst]);
    setTimeout(
      () => setParticles((p) => p.filter((pt) => !burst.find((b) => b.id === pt.id))),
      LIFETIME
    );
  }, []);

  return { particles, spawnParticles };
}
