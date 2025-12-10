import { EMOJIS, SCORE_RULES } from "../constants";

export const initialState = {
  cards: [],
  flipped: [],
  matched: [],
  score: 0,
  moves: 0,
  streak: 0,
  bestStreak: 0,
  phase: "idle", // idle | playing | won
  lockBoard: false,
};

function buildShuffledDeck() {
  return [...EMOJIS, ...EMOJIS]
    .map((emoji, i) => ({ id: i, emoji }))
    .sort(() => Math.random() - 0.5)
    .map((card, index) => ({ ...card, index }));
}

function calcBonus(streak) {
  if (streak >= 3) return SCORE_RULES.TRIPLE_PLUS_STREAK;
  if (streak === 2) return SCORE_RULES.DOUBLE_STREAK;
  return SCORE_RULES.BASE;
}

export function gameReducer(state, action) {
  switch (action.type) {
    case "INIT":
      return { ...initialState, cards: buildShuffledDeck(), phase: "playing" };

    case "FLIP": {
      if (state.lockBoard) return state;
      const { index } = action;
      if (state.flipped.includes(index) || state.matched.includes(index)) return state;
      const newFlipped = [...state.flipped, index];
      if (newFlipped.length === 2) {
        return { ...state, flipped: newFlipped, lockBoard: true, moves: state.moves + 1 };
      }
      return { ...state, flipped: newFlipped };
    }

    case "CHECK_MATCH": {
      const [a, b] = state.flipped;
      const isMatch = state.cards[a]?.emoji === state.cards[b]?.emoji;
      if (isMatch) {
        const newMatched = [...state.matched, a, b];
        const newStreak = state.streak + 1;
        const won = newMatched.length === state.cards.length;
        return {
          ...state,
          flipped: [],
          matched: newMatched,
          score: state.score + calcBonus(newStreak),
          streak: newStreak,
          bestStreak: Math.max(state.bestStreak, newStreak),
          lockBoard: false,
          phase: won ? "won" : "playing",
        };
      }
      return { ...state, streak: 0, lockBoard: true };
    }

    case "RESET_FLIPPED":
      return { ...state, flipped: [], lockBoard: false };

    default:
      return state;
  }
}
