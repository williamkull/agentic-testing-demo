import type { Request, Response, NextFunction } from 'express';
import { logger } from '../logger.js';

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const message = err instanceof Error ? err.message : 'Unknown error';
  logger.error({ requestId: req.id, err: message }, 'unhandled error');
  res.status(500).json({ error: message, requestId: req.id });
}
