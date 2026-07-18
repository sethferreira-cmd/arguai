import { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiError } from "../../utils/ApiError";
import { submitMessage } from "./messages.service";

export const create = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const result = await submitMessage(req.user.userId, req.params.id, req.body.content);
  res.status(201).json(result);
});
