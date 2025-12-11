// Reusable atom — used in Scoreboard and WinOverlay
export function StatCard({ emoji, label, value }) {
  return (
    <div className="stat-card">
      <span className="stat-emoji">{emoji}</span>
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
