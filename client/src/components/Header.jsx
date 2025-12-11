import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "./Button";

export function Header({ onRestart }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const isGame = location.pathname === "/game";
  const isLeaderboard = location.pathname === "/leaderboard";
  const isAuth = location.pathname === "/login" || location.pathname === "/register";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="header">
      {/* Logo — always navigates home */}
      <div className="logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
        <span className="logo-icon">🔮</span>
        <span className="logo-text">MEMORA</span>
      </div>

      <nav className="header-nav">
        {/* Restart button — only on game page */}
        {isGame && onRestart && (
          <Button variant="ghost" onClick={onRestart} title="Restart (R)">
            ↺ Restart
          </Button>
        )}

        {/* Leaderboard button — everywhere except leaderboard and auth pages */}
        {!isLeaderboard && !isAuth && (
          <Button variant="ghost" onClick={() => navigate("/leaderboard")}>
            🏆 Board
          </Button>
        )}

        {/* Back button — on leaderboard */}
        {isLeaderboard && (
          <Button variant="ghost" onClick={() => navigate("/")}>
            ← Back
          </Button>
        )}

        {/* User info or login button */}
        {user ? (
          <div className="header-user">
            <span className="header-username">👤 {user.username}</span>
            <Button variant="ghost" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        ) : (
          !isAuth && (
            <Button variant="ghost" onClick={() => navigate("/login")}>
              Login
            </Button>
          )
        )}
      </nav>
    </header>
  );
}
