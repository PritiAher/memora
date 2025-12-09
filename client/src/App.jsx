import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import IdlePage        from "./pages/IdlePage";
import GamePage        from "./pages/GamePage";
import LeaderboardPage from "./pages/LeaderboardPage";
import LoginPage       from "./pages/LoginPage";
import RegisterPage    from "./pages/RegisterPage";

/**
 * ProtectedRoute — redirects to /login if user is not authenticated.
 * Wrap any route that requires login with this component.
 */
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="app" style={{ justifyContent: "center" }}>Loading...</div>;
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/"            element={<IdlePage />} />
      <Route path="/game"        element={<GamePage />} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />
      <Route path="/login"       element={<LoginPage />} />
      <Route path="/register"    element={<RegisterPage />} />
      {/* Catch-all → home */}
      <Route path="*"            element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export { ProtectedRoute };
