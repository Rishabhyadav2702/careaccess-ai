import { Router } from "express";
import {
  clearChatHistory,
  getAiStatus,
  getChatHistory,
  sendChatMessage,
} from "../controllers/aiController.js";
import { protect } from "../middleware/auth.js";
import { aiLimiter } from "../middleware/rateLimiters.js";
import { validateRequest } from "../middleware/validate.js";
import { aiChatValidation } from "../validation/schemas.js";

const router = Router();

router.use(protect);

router.get("/status", getAiStatus);
router.get("/history", getChatHistory);
router.delete("/history", clearChatHistory);
router.post("/chat", aiLimiter, aiChatValidation, validateRequest, sendChatMessage);

export default router;
