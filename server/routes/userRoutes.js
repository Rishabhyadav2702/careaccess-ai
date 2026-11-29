import { Router } from "express";
import {
  changePassword,
  getDashboardSummary,
  getProfile,
  updateProfile,
} from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validate.js";
import {
  changePasswordValidation,
  profileUpdateValidation,
} from "../validation/schemas.js";

const router = Router();

router.use(protect);

router.get("/profile", getProfile);
router.put("/profile", profileUpdateValidation, validateRequest, updateProfile);
router.put(
  "/change-password",
  changePasswordValidation,
  validateRequest,
  changePassword
);
router.get("/dashboard", getDashboardSummary);

export default router;
