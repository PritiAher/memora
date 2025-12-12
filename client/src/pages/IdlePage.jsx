import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Header } from "../components/Header";
import { Button } from "../components/Button";
import { EMOJIS } from "../constants";

export default function IdlePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="app">
      <Header />
      <div className="idle-screen">
        <div className="idle-emojis">
          {EMOJIS.map((emoji, i) => (
            <span key={i} className="idle-emoji" style={{ animationDelay: `${i * 0.12}s` }}>
              {emoji}
            </span>
          ))}
        </div>

        <h1 className="idle-title">MEMORA</h1>
        <p className="idle-sub">Flip cards · Match pairs · Chase streaks</p>

        {/* Show welcome message if logged in */}
        {user && (
          <p className="idle-welcome">Welcome back, <strong>{user.username}</strong> 👋</p>
        )}

        <div className="idle-actions">
          <Button className="large" onClick={() => navigate("/game")}>
            ▶ Start Game
          </Button>
          <Button variant="ghost" onClick={() => navigate("/leaderboard")}>
            🏆 Leaderboard
          </Button>
          {!user && (
            <Button variant="ghost" onClick={() => navigate("/login")}>
              Login to save scores
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
