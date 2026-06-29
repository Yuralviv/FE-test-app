import { useMemo, useState } from 'react'
import { Box } from '@mui/material'
import { useDevices } from '../../hooks/useDevices'
import DeviceDetailsDialog from '../DeviceDetails/DeviceDetailsDialog'
import DevicesTable from '../DevicesTable/DevicesTable'
import RequestState from '../RequestState/RequestState'

export default function Board() {
  const { devices, loading, error, refetch } = useDevices()
  const [selectedDeviceId, setSelectedDeviceId] = useState(null)

  const selectedDevice = useMemo(
    () => devices.find((device) => device.id === selectedDeviceId) ?? null,
    [devices, selectedDeviceId],
  )

  const handleDetailsClick = (device) => {
    setSelectedDeviceId(device.id)
    refetch({ silent: true })
  }

  return (
    <Box
      component="main"
      sx={{
        minHeight: '100%',
        display: 'flex',
        p: 3,
        bgcolor: 'grey.100',
      }}
    >
      <RequestState loading={loading} error={error}>
        <DevicesTable devices={devices} onDetailsClick={handleDetailsClick} />
      </RequestState>

      <DeviceDetailsDialog
        device={selectedDevice}
        open={selectedDeviceId != null}
        onClose={() => setSelectedDeviceId(null)}
      />
    </Box>
  )
}
