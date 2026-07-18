import { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiError } from "../../utils/ApiError";
import { getOverview, getFallacyBreakdown, getProgressOverTime } from "./stats.service";

export const overview = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  res.status(200).json(await getOverview(req.user.userId));
});

export const fallacies = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  res.status(200).json({ fallacies: await getFallacyBreakdown(req.user.userId) });
});

export const progress = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  res.status(200).json({ progress: await getProgressOverTime(req.user.userId) });
});
