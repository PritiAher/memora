import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { API_BASE } from "../constants";

const AuthContext = createContext(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

/**
 * AuthProvider — wraps the whole app.
 * Stores user + token in state AND localStorage so sessions persist.
 * Any component can call useAuth() to get user info or auth actions.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("memora_token"));
  const [loading, setLoading] = useState(true); // true while verifying token on mount

  // ── On mount: verify existing token ────────────────────────────────────────
  useEffect(() => {
    const verifyToken = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`${API_BASE}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else {
          // Token invalid or expired — clear it
          localStorage.removeItem("memora_token");
          setToken(null);
        }
      } catch {
        localStorage.removeItem("memora_token");
        setToken(null);
      } finally {
        setLoading(false);
      }
    };
    verifyToken();
  }, [token]);

  // ── Register ────────────────────────────────────────────────────────────────
  const register = useCallback(async (username, email, password) => {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Registration failed");

    localStorage.setItem("memora_token", data.token);
    setToken(data.token);
    setUser(data.user);
    return data;
  }, []);

  // ── Login ───────────────────────────────────────────────────────────────────
  const login = useCallback(async (email, password) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");

    localStorage.setItem("memora_token", data.token);
    setToken(data.token);
    setUser(data.user);
    return data;
  }, []);

  // ── Logout ──────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    localStorage.removeItem("memora_token");
    setToken(null);
    setUser(null);
  }, []);

  const value = { user, token, loading, register, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
