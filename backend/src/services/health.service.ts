import { env } from '../config/env.js'
import type { HealthStatus } from '../types/api.js'

export function getHealthStatus(): HealthStatus {
  return {
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    environment: env.NODE_ENV,
  }
}
