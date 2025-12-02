# 🔮 Memora — MERN Stack Memory Game

A full-stack memory card game built with **MongoDB + Express + React + Node.js**.

Features user authentication (JWT), a global leaderboard stored in MongoDB, and a complete game with streaks, scoring, and animations.

---

## 🗂 Project Structure

```
memora-mern/
├── package.json              ← root — runs client + server together
│
├── server/                   ← Node + Express backend
│   ├── index.js              ← Express app entry point
│   ├── .env.example          ← copy to .env and fill in values
│   ├── config/
│   │   └── db.js             ← MongoDB connection
│   ├── models/
│   │   ├── User.js           ← Mongoose User schema (bcrypt password hashing)
│   │   └── Score.js          ← Mongoose Score schema
│   ├── controllers/
│   │   ├── authController.js       ← register, login, getMe
│   │   └── leaderboardController.js ← saveScore, getLeaderboard, getMyScores
│   ├── middleware/
│   │   ├── auth.js           ← JWT protect middleware
│   │   └── errorHandler.js   ← global error handler
│   └── routes/
│       ├── authRoutes.js
│       └── leaderboardRoutes.js
│
└── client/                   ← React frontend
    ├── index.html
    ├── vite.config.js        ← proxies /api to Express
    └── src/
        ├── main.jsx           ← entry — BrowserRouter + AuthProvider + ErrorBoundary
        ├── App.jsx            ← routes
        ├── constants/
        ├── context/
        │   └── AuthContext.jsx  ← global auth state (user, token, login, logout)
        ├── reducers/
        │   └── gameReducer.js
        ├── hooks/
        │   ├── useTimer.js
        │   ├── useParticles.js
        │   ├── useKeyboard.js
        │   └── useLeaderboard.js  ← fetches from MongoDB API
        ├── components/
        │   ├── ErrorBoundary.jsx
        │   ├── Header.jsx
        │   ├── Button.jsx
        │   ├── StatCard.jsx
        │   ├── Card.jsx
        │   ├── Board.jsx
        │   ├── Scoreboard.jsx
        │   ├── StreakBadge.jsx
        │   ├── WinOverlay.jsx
        │   └── ParticleLayer.jsx
        ├── pages/
        │   ├── IdlePage.jsx
        │   ├── GamePage.jsx
        │   ├── LeaderboardPage.jsx
        │   ├── LoginPage.jsx
        │   └── RegisterPage.jsx
        └── styles/
            └── index.css
```

---

## 🚀 Setup & Run

### Step 1 — Install MongoDB
- Download from https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (free cloud): https://www.mongodb.com/atlas

### Step 2 — Create server .env file
```bash
cd server
cp .env.example .env
```
Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/memora
JWT_SECRET=pick_any_long_random_string_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### Step 3 — Install all dependencies
```bash
# From root folder
npm run install-all
```

### Step 4 — Run both servers
```bash
# From root folder — starts both client and server together
npm run dev
```

- Frontend: http://localhost:5173
- Backend:  http://localhost:5000
- API health check: http://localhost:5000/api/health

---

## 🔌 API Endpoints

### Auth
| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login + get JWT |
| GET  | `/api/auth/me` | Private | Get current user |

### Leaderboard
| Method | Route | Access | Description |
|---|---|---|---|
| GET  | `/api/leaderboard` | Public | Get top 10 global scores |
| POST | `/api/leaderboard` | Private | Save a new score |
| GET  | `/api/leaderboard/me` | Private | Get my personal scores |

---

## 🎮 How Auth Works

```
Register/Login → server returns JWT token
Token stored in localStorage
Every protected request sends: Authorization: Bearer <token>
Server middleware verifies token → attaches user to req.user
```

---

## ⚛️ Concepts Demonstrated

**Backend**
- REST API design with Express
- MongoDB schemas with Mongoose
- Password hashing with bcryptjs
- JWT authentication
- Protected routes middleware
- Global error handling
- Rate limiting (brute force protection)
- CORS configuration

**Frontend**
- `useReducer` for game state
- `useContext` for global auth state
- `React.memo` for performance
- `forwardRef` for DOM access
- Custom hooks (useTimer, useParticles, useKeyboard, useLeaderboard)
- React Router v6 with protected routes
- Fetch API for HTTP requests
- JWT token management in localStorage
- Error Boundary (class component)
- Loading / error / empty states in UI
