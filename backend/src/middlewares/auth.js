import { env } from "../config/env.js";
import { verifyAccess } from "../utils/jwt.js";

export function requireAuth(req, res, next) {
  try {
    const cookieTok = req.cookies?.[env.COOKIE_ACCESS];
    const header = req.headers.authorization?.split(" ")[1];
    const token = cookieTok || header;
    if (!token)
      return res.status(401).json({ success: false, message: "Unauthorized" });

    const decoded = verifyAccess(token);
    req.user = { id: decoded.sub, email: decoded.email };
    next();
  } catch {
    return res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
}
