import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";
import { isProduction } from "../config/env";

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({ error: { message: `Route not found: ${req.method} ${req.path}` } });
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      error: { message: err.message, details: err.details },
    });
  }

  console.error("Unhandled error:", err);

  res.status(500).json({
    error: {
      message: "Internal server error",
      ...(isProduction ? {} : { raw: String(err) }),
    },
  });
}
