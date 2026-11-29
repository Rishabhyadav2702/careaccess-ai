import { env } from "../config/env.js";

export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found.`,
  });
}

export function errorHandler(err, _req, res, _next) {
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: messages[0] || "Invalid input data.",
      errors: messages,
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid resource identifier format.",
    });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || "field";
    return res.status(409).json({
      success: false,
      message: `An account or record with that ${field} already exists.`,
    });
  }

  const statusCode = err.statusCode || 500;
  const message =
    statusCode < 500
      ? err.message
      : "An unexpected server error occurred. Please try again.";

  if (statusCode >= 500 && env.nodeEnv !== "test") {
    console.error("[CareAccess Server Error]", err.message);
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
}
