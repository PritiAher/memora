const Score = require("../models/Score");

// ── @route   POST /api/leaderboard ───────────────────────────────────────────
// ── @access  Private
// Save a new score after winning a game
const saveScore = async (req, res, next) => {
  try {
    const { score, moves, seconds, stars } = req.body;

    if (!score || !moves || !seconds || !stars) {
      return res.status(400).json({ message: "All score fields are required" });
    }

    const newScore = await Score.create({
      user: req.user._id,  // from protect middleware
      score,
      moves,
      seconds,
      stars,
    });

    // Populate user info before sending back
    await newScore.populate("user", "username avatar");

    res.status(201).json({ score: newScore });
  } catch (error) {
    next(error);
  }
};

// ── @route   GET /api/leaderboard ────────────────────────────────────────────
// ── @access  Public
// Get global top 10 scores
const getLeaderboard = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    const scores = await Score.find()
      .sort({ score: -1, moves: 1 })   // highest score first, fewest moves as tiebreaker
      .limit(limit)
      .populate("user", "username avatar") // join with User collection
      .lean(); // returns plain JS objects instead of Mongoose docs — faster

    res.status(200).json({ scores });
  } catch (error) {
    next(error);
  }
};

// ── @route   GET /api/leaderboard/me ─────────────────────────────────────────
// ── @access  Private
// Get current user's personal best scores
const getMyScores = async (req, res, next) => {
  try {
    const scores = await Score.find({ user: req.user._id })
      .sort({ score: -1, moves: 1 })
      .limit(5)
      .lean();

    res.status(200).json({ scores });
  } catch (error) {
    next(error);
  }
};

module.exports = { saveScore, getLeaderboard, getMyScores };
