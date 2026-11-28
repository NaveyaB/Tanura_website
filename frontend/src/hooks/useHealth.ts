import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import type { ApiResponse, HealthStatus } from '../types/api'

export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: async () => {
      const response = await api.get<ApiResponse<HealthStatus>>('/health')
      return response.data
    },
  })
}
