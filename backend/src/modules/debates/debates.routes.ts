import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { validateBody } from "../../middleware/validateRequest";
import { createDebateSchema } from "./debates.validators";
import { create, list, getOne, end, remove } from "./debates.controller";
import messagesRouter from "../messages/messages.routes";

const router = Router();

router.use(requireAuth);

router.post("/", validateBody(createDebateSchema), create);
router.get("/", list);
router.get("/:id", getOne);
router.patch("/:id/end", end);
router.delete("/:id", remove);
router.use("/:id/messages", messagesRouter);

export default router;
