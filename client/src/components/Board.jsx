import { forwardRef } from "react";
import { Card } from "./Card";

export const Board = forwardRef(function Board({ cards, flipped, matched, onCardClick }, ref) {
  return (
    <div className="board" ref={ref}>
      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          isFaceUp={flipped.includes(card.index) || matched.includes(card.index)}
          isMatched={matched.includes(card.index)}
          onClick={() => onCardClick(card.index)}
        />
      ))}
    </div>
  );
});
