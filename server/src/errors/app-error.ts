import type { ApiErrorDetails } from '../models/dto/api-error.dto';

export class AppError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly details?: ApiErrorDetails,
    public readonly status = 400,
  ) {
    super(message);
  }
}
