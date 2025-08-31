import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import passport from "passport";

import { env } from "./config/env.js";
import "./config/passport.js"; // register strategies
import { swaggerServe, swaggerSetup } from "./docs/swagger.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(morgan(env.isDev ? "dev" : "combined"));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));
app.use(passport.initialize());

app.get("/api/health", (_req, res) =>
  res.json({ ok: true, time: new Date().toISOString() })
);
app.use("/api/docs", swaggerServe, swaggerSetup);
app.use("/api/auth", authRoutes);

// 404
app.use((req, res, next) => {
  res.status(404);
  next(new Error(`Route not found: ${req.originalUrl}`));
});

// Global error
app.use((err, _req, res, _next) => {
  const status =
    res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  res
    .status(status)
    .json({ success: false, message: err.message || "Server error" });
});

export default app;
