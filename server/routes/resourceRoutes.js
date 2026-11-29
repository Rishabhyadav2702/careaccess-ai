import { Router } from "express";
import {
  getResourceById,
  listResources,
} from "../controllers/resourceController.js";

const router = Router();

router.get("/", listResources);
router.get("/:id", getResourceById);

export default router;
