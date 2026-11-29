import { Router } from "express";
import {
  forgotPassword,
  getMe,
  login,
  logout,
  register,
} from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
import { authLimiter } from "../middleware/rateLimiters.js";
import { validateRequest } from "../middleware/validate.js";
import {
  forgotPasswordValidation,
  loginValidation,
  registerValidation,
} from "../validation/schemas.js";

const router = Router();

router.post("/register", authLimiter, registerValidation, validateRequest, register);
router.post("/login", authLimiter, loginValidation, validateRequest, login);
router.post(
  "/forgot-password",
  authLimiter,
  forgotPasswordValidation,
  validateRequest,
  forgotPassword
);
router.get("/me", protect, getMe);
router.post("/logout", logout);

export default router;
