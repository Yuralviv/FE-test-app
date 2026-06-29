import { useCallback, useEffect, useState } from 'react'
import { getDevices } from '../api/devices'

export function useDevices() {
  const [devices, setDevices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchDevices = useCallback(async ({ silent = false } = {}) => {
    if (!silent) {
      setLoading(true)
      setError(null)
    }

    try {
      const response = await getDevices()
      setDevices(response.data ?? [])
    } catch (err) {
      setDevices([])
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      if (!silent) {
        setLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    fetchDevices()
  }, [fetchDevices])

  return {
    devices,
    loading,
    error,
    refetch: fetchDevices,
  }
}
