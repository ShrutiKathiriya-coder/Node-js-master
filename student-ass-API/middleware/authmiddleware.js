const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ status: false, error: "Auth token is required" });
  }

  try {
    // Remove "Bearer " prefix if present
    token = token.slice(7, token.length);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({ status: false, error: "Token is invalid" });
  }
};

module.exports = auth;
