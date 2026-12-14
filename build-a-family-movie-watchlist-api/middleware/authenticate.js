import jwt from "jsonwebtoken";

export const JWT_SECRET = process.env.JWT_SECRET || "family-movie-secret";

export function authenticate(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ") || !header.slice(7).trim()) {
    return res.status(401).json({ error: "No token provided." });
  }

  try {
    req.user = jwt.verify(header.slice(7).trim(), JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token." });
  }
}
