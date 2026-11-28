export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

export interface HealthStatus {
  status: 'ok'
  uptime: number
  timestamp: string
  environment: 'development' | 'production' | 'test'
}
