export function Button({ children, onClick, variant = "primary", className = "", type = "button", disabled = false }) {
  const base = variant === "ghost" ? "restart-btn" : "play-btn";
  return (
    <button
      type={type}
      className={`${base} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
