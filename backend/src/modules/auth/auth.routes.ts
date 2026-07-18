import { Router } from "express";
import { register, login, me } from "./auth.controller";
import { validateBody } from "../../middleware/validateRequest";
import { registerSchema, loginSchema } from "./auth.validators";
import { requireAuth } from "../../middleware/auth";

const router = Router();

router.post("/register", validateBody(registerSchema), register);
router.post("/login", validateBody(loginSchema), login);
router.get("/me", requireAuth, me);

export default router;
