import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { overview, fallacies, progress } from "./stats.controller";

const router = Router();

router.use(requireAuth);

router.get("/overview", overview);
router.get("/fallacies", fallacies);
router.get("/progress", progress);

export default router;
