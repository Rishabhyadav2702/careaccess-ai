import { Router } from "express";
import {
  createHealthRecord,
  deleteHealthRecord,
  getHealthRecords,
  updateHealthRecord,
} from "../controllers/healthController.js";
import { protect } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validate.js";
import {
  healthRecordValidation,
  objectIdParam,
} from "../validation/schemas.js";

const router = Router();

router.use(protect);

router.get("/", getHealthRecords);
router.post("/", healthRecordValidation, validateRequest, createHealthRecord);
router.put(
  "/:id",
  objectIdParam,
  healthRecordValidation,
  validateRequest,
  updateHealthRecord
);
router.delete("/:id", objectIdParam, validateRequest, deleteHealthRecord);

export default router;
