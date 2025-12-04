const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * protect — middleware that verifies JWT token.
 * Attaches the user object to req.user if valid.
 * Used on any route that requires authentication.
 */
const protect = async (req, res, next) => {
  let token;

  // JWT is sent in Authorization header as "Bearer <token>"
  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorised — no token" });
  }

  try {
    // Verify the token using the secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request (exclude password)
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Not authorised — invalid token" });
  }
};

module.exports = { protect };
