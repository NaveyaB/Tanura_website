import type { NextFunction, Request, Response } from 'express'
import { AppError } from '../utils/app-error.js'

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  })
}

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({ success: false, message: error.message })
    return
  }

  console.error('[error]', error)
  res.status(500).json({ success: false, message: 'Internal server error' })
}
