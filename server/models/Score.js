const mongoose = require("mongoose");

const scoreSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",   // Reference to User model
      required: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
    },
    moves: {
      type: Number,
      required: true,
      min: 1,
    },
    seconds: {
      type: Number,
      required: true,
      min: 0,
    },
    stars: {
      type: Number,
      required: true,
      min: 1,
      max: 3,
    },
  },
  {
    timestamps: true,
  }
);

// ── Index for fast leaderboard queries ───────────────────────────────────────
// Compound index: sort by score descending, then moves ascending
scoreSchema.index({ score: -1, moves: 1 });

module.exports = mongoose.model("Score", scoreSchema);
