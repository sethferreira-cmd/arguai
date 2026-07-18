import { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiError } from "../../utils/ApiError";
import {
  createDebate,
  listDebates,
  getDebateById,
  endDebate,
  deleteDebate,
} from "./debates.service";
import { listDebatesQuerySchema } from "./debates.validators";

export const create = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const result = await createDebate(req.user.userId, req.body);
  res.status(201).json(result);
});

export const list = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const { page, pageSize } = listDebatesQuerySchema.parse(req.query);
  const result = await listDebates(req.user.userId, page, pageSize);
  res.status(200).json(result);
});

export const getOne = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const debate = await getDebateById(req.user.userId, req.params.id);
  res.status(200).json({ debate });
});

export const end = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const debate = await endDebate(req.user.userId, req.params.id);
  res.status(200).json({ debate });
});

export const remove = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  await deleteDebate(req.user.userId, req.params.id);
  res.status(204).send();
});
