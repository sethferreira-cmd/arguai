import { Router } from "express";
import { validateBody } from "../../middleware/validateRequest";
import { createMessageSchema } from "./messages.validators";
import { create } from "./messages.controller";

const router = Router({ mergeParams: true });

router.post("/", validateBody(createMessageSchema), create);

export default router;
