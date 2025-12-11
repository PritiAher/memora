import { memo } from "react";

export const Card = memo(function Card({ card, isFaceUp, isMatched, onClick }) {
  const classes = ["card-wrapper", isFaceUp ? "flipped" : "", isMatched ? "matched" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      onClick={onClick}
      role="button"
      aria-label={isFaceUp ? `Card: ${card.emoji}` : "Hidden card"}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
    >
      <div className="card-inner">
        <div className="card-face card-back">
          <span className="card-back-icon">✦</span>
        </div>
        <div className="card-face card-front">
          <span className="card-emoji">{card.emoji}</span>
          {isMatched && <div className="match-ring" />}
        </div>
      </div>
    </div>
  );
});
