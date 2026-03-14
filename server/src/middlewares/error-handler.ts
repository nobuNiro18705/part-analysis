import type { NextFunction, Request, Response } from 'express';
import type { ApiErrorResponse } from '../models/dto/api-error.dto';
import { AppError } from '../errors/app-error';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof AppError) {
    const response: ApiErrorResponse = {
      code: err.code,
      message: err.message,
      details: err.details,
    };
    res.status(err.status).json(response);
    return;
  }

  const message = err instanceof Error ? err.message : 'unexpected error';
  res.status(400).json({
    code: 'VALIDATION_ERROR',
    message,
  } satisfies ApiErrorResponse);
}
