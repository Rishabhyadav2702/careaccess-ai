import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import User from "../models/User.js";

export const AUTH_COOKIE_NAME = "careaccess_token";

export function signAuthToken(user, rememberMe = false) {
  return jwt.sign(
    { id: user._id.toString(), role: user.role },
    env.jwtSecret,
    { expiresIn: rememberMe ? env.jwtRememberExpiresIn : env.jwtExpiresIn }
  );
}

export function getAuthCookieOptions(rememberMe = false) {
  const base = {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: env.isProduction ? "none" : "lax",
    path: "/",
  };

  if (rememberMe) {
    base.maxAge = 7 * 24 * 60 * 60 * 1000;
  }

  return base;
}

export function csrfProtection(req, res, next) {
  const safeMethods = ["GET", "HEAD", "OPTIONS"];
  if (safeMethods.includes(req.method)) {
    return next();
  }

  const hasCookieToken = Boolean(req.cookies?.[AUTH_COOKIE_NAME]);
  const hasBearerHeader = req.headers.authorization?.startsWith("Bearer ");

  // Only enforce custom-header CSRF check when cookie auth is active without explicit Bearer auth
  if (hasCookieToken && !hasBearerHeader) {
    const requestedWith = req.get("X-Requested-With");
    if (requestedWith !== "CareAccess-Web") {
      return res.status(403).json({
        success: false,
        message: "Forbidden: missing required request verification header.",
      });
    }
  }

  return next();
}

export async function protect(req, res, next) {
  try {
    let token = req.cookies?.[AUTH_COOKIE_NAME];

    if (!token && req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please log in to continue.",
      });
    }

    const decoded = jwt.verify(token, env.jwtSecret);
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Session is no longer valid. Please log in again.",
      });
    }

    req.user = user;
    return next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Your session has expired. Please log in again.",
      });
    }
    return res.status(401).json({
      success: false,
      message: "Invalid authentication token.",
    });
  }
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to perform this action.",
      });
    }
    return next();
  };
}
