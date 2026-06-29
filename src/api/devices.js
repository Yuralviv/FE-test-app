import { apiClient } from './client'

export function getDevices() {
  return apiClient('/devices')
}
