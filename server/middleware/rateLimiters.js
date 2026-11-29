import rateLimit from "express-rate-limit";
import { env } from "../config/env.js";

const isTest = env.nodeEnv === "test";

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isTest ? 500 : 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many authentication attempts. Please wait 15 minutes and try again.",
  },
});

export const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isTest ? 500 : 35,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Rate limit reached for AI and symptom requests. Please wait a few minutes.",
  },
});

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isTest ? 1000 : 250,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests from this IP. Please try again shortly.",
  },
});
