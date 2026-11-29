import User from "../models/User.js";
import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  signAuthToken,
} from "../middleware/auth.js";

export async function register(req, res, next) {
  try {
    const { name, email, password, acceptedTerms } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "An account with this email address already exists.",
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      acceptedTermsAt: acceptedTerms ? new Date() : new Date(),
    });

    const token = signAuthToken(user, false);
    res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions(false));

    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      user: user.toJSON(),
    });
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password, rememberMe = false } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const token = signAuthToken(user, Boolean(rememberMe));
    res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions(Boolean(rememberMe)));

    return res.status(200).json({
      success: true,
      message: "Logged in successfully.",
      user: user.toJSON(),
    });
  } catch (error) {
    return next(error);
  }
}

export async function getMe(req, res) {
  return res.status(200).json({
    success: true,
    user: req.user.toJSON(),
  });
}

export async function logout(_req, res) {
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    path: "/",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
}

export async function forgotPassword(_req, res) {
  // We intentionally return a uniform message without disclosing account existence
  // and transparently note that automated email delivery is not configured in this environment.
  return res.status(200).json({
    success: true,
    emailDeliveryConfigured: false,
    message:
      "If an account matches that email, password recovery requires an SMTP email service configured on the server. In this local/demo environment, please contact your administrator or register a new account.",
  });
}
