import { useReducer, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";

import { gameReducer, initialState } from "../reducers/gameReducer";
import { useTimer }       from "../hooks/useTimer";
import { useParticles }   from "../hooks/useParticles";
import { useKeyboard }    from "../hooks/useKeyboard";
import { useLeaderboard } from "../hooks/useLeaderboard";
import { useAuth }        from "../context/AuthContext";
import { FLIP_DELAY, RATING_THRESHOLDS } from "../constants";

import { Header }        from "../components/Header";
import { Scoreboard }    from "../components/Scoreboard";
import { Board }         from "../components/Board";
import { StreakBadge }   from "../components/StreakBadge";
import { WinOverlay }    from "../components/WinOverlay";
import { ParticleLayer } from "../components/ParticleLayer";

export default function GamePage() {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const { saveScore } = useLeaderboard();

  const [state, dispatch] = useReducer(gameReducer, initialState);
  const { cards, flipped, matched, score, moves, streak, bestStreak, phase } = state;

  const boardRef = useRef(null);
  const { seconds, reset: resetTimer } = useTimer(phase === "playing");
  const { particles, spawnParticles }  = useParticles();

  // Auto-start game on mount
  useEffect(() => { dispatch({ type: "INIT" }); }, []);

  const handleStart = useCallback(() => {
    resetTimer();
    dispatch({ type: "INIT" });
  }, [resetTimer]);

  const handleCardClick = useCallback((index) => {
    dispatch({ type: "FLIP", index });
  }, []);

  // R → restart
  useKeyboard({ r: handleStart, R: handleStart });

  // Save score to MongoDB when game is won
  useEffect(() => {
    if (phase !== "won") return;
    const stars =
      moves <= RATING_THRESHOLDS.LEGENDARY ? 3
      : moves <= RATING_THRESHOLDS.BRILLIANT ? 2
      : 1;
    // Only save if user is logged in
    if (user && token) {
      saveScore({ score, moves, seconds, stars }, token);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  // Check for match after 2 cards are flipped
  useEffect(() => {
    if (flipped.length !== 2) return;
    const [a, b] = flipped;
    const isMatch = cards[a]?.emoji === cards[b]?.emoji;

    if (isMatch) {
      const board = boardRef.current;
      if (board) {
        const rect = board.getBoundingClientRect();
        spawnParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
      const t = setTimeout(() => dispatch({ type: "CHECK_MATCH" }), 400);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        dispatch({ type: "CHECK_MATCH" });
        setTimeout(() => dispatch({ type: "RESET_FLIPPED" }), 50);
      }, FLIP_DELAY);
      return () => clearTimeout(t);
    }
  }, [flipped, cards, spawnParticles]);

  return (
    <div className="app">
      <ParticleLayer particles={particles} />
      <Header onRestart={handleStart} />
      <Scoreboard score={score} moves={moves} streak={streak} seconds={seconds} />
      <StreakBadge streak={streak} />

      <Board
        ref={boardRef}
        cards={cards}
        flipped={flipped}
        matched={matched}
        onCardClick={handleCardClick}
      />

      {/* Hint for guests */}
      {!user && phase === "playing" && (
        <p className="guest-hint">
          🔒 <span onClick={() => navigate("/login")} className="guest-hint-link">Login</span> to save your score to the global leaderboard
        </p>
      )}

      {phase === "won" && (
        <WinOverlay
          score={score}
          moves={moves}
          seconds={seconds}
          bestStreak={bestStreak}
          onReplay={handleStart}
          onLeaderboard={() => navigate("/leaderboard")}
        />
      )}
    </div>
  );
}
