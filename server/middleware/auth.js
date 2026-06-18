const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    // Ensure JWT_SECRET is defined
    if (!process.env.JWT_SECRET) {
      console.error("❌ Missing JWT_SECRET in environment variables");
      return res.status(500).json({ message: "Server misconfiguration" });
    }

    let token;

    // CASE 1: Authorization header (Bearer token)
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    // CASE 2: Token from cookies (optional support)
    if (!token && req.cookies?.token) {
      token = req.cookies.token;
    }

    // If token not present
    if (!token) {
      return res.status(401).json({ message: "Unauthorized: Token missing" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user ID to request object
    req.userId = decoded.userId;

    next(); // Continue
  } catch (error) {
    return res.status(401).json({
      message: "Unauthorized: Invalid or expired token",
    });
  }
};

module.exports = { auth };
