const express = require("express");
const router = express.Router();
const {
  saveScore,
  getLeaderboard,
  getMyScores,
} = require("../controllers/leaderboardController");
const { protect } = require("../middleware/auth");

// Public
router.get("/", getLeaderboard);

// Private
router.post("/", protect, saveScore);
router.get("/me", protect, getMyScores);

module.exports = router;
