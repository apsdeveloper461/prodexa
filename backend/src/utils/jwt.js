import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function signAccess(payload) {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.ACCESS_TOKEN_EXPIRES,
  });
}
export function signRefresh(payload) {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: env.REFRESH_TOKEN_EXPIRES,
  });
}
export function verifyAccess(token) {
  return jwt.verify(token, env.JWT_ACCESS_SECRET);
}
export function verifyRefresh(token) {
  return jwt.verify(token, env.JWT_REFRESH_SECRET);
}

export function setAuthCookies(res, user) {
  const access = signAccess({ sub: user.id, email: user.email });
  const refresh = signRefresh({ sub: user.id });

  const common = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  };
  res.cookie(env.COOKIE_ACCESS, access, { ...common, maxAge: 15 * 60 * 1000 });
  res.cookie(env.COOKIE_REFRESH, refresh, {
    ...common,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}
export function clearAuthCookies(res) {
  res.clearCookie(env.COOKIE_ACCESS);
  res.clearCookie(env.COOKIE_REFRESH);
}
