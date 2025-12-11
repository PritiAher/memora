export function ParticleLayer({ particles }) {
  return (
    <div className="particle-layer" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.x,
            top: p.y,
            "--angle": `${p.angle}deg`,
            "--color": p.color,
          }}
        />
      ))}
    </div>
  );
}
