import { Router } from "express";
import {
  analyzeSymptoms,
  deleteSymptomAssessment,
  getSymptomAssessmentById,
  getSymptomCatalog,
  getSymptomHistory,
} from "../controllers/symptomController.js";
import { protect } from "../middleware/auth.js";
import { aiLimiter } from "../middleware/rateLimiters.js";
import { validateRequest } from "../middleware/validate.js";
import {
  objectIdParam,
  symptomAnalyzeValidation,
} from "../validation/schemas.js";

const router = Router();

router.get("/catalog", getSymptomCatalog);

router.use(protect);

router.post(
  "/analyze",
  aiLimiter,
  symptomAnalyzeValidation,
  validateRequest,
  analyzeSymptoms
);
router.get("/history", getSymptomHistory);
router.get("/history/:id", objectIdParam, validateRequest, getSymptomAssessmentById);
router.delete("/history/:id", objectIdParam, validateRequest, deleteSymptomAssessment);

export default router;
