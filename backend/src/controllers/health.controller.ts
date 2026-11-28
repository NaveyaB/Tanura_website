import type { Request, Response } from 'express'
import { getHealthStatus } from '../services/health.service.js'
import type { ApiResponse, HealthStatus } from '../types/api.js'

export function healthCheck(_req: Request, res: Response): void {
  const payload: ApiResponse<HealthStatus> = {
    success: true,
    message: 'Tanura Bakers & Cafe API is running',
    data: getHealthStatus(),
  }

  res.status(200).json(payload)
}
