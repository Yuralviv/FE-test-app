import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography,
} from '@mui/material'
import { DEVICE_DETAIL_FIELDS } from '../../constants/deviceDetailFields'
import { getDeviceCoordinates } from '../../utils/deviceGeo'
import DeviceMap from './DeviceMap'

function DetailField({ label, value }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2">{value ?? '—'}</Typography>
    </Box>
  )
}

export default function DeviceDetailsDialog({ device, open, onClose }) {
  const coordinates = device ? getDeviceCoordinates(device.geo) : null

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Device details</DialogTitle>
      <DialogContent dividers>
        {!device ? null : (
          <Stack spacing={2}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: 2,
              }}
            >
              {DEVICE_DETAIL_FIELDS.map((field) => (
                <DetailField
                  key={field.id}
                  label={field.label}
                  value={field.getValue(device)}
                />
              ))}
            </Box>

            <Divider />

            <Box>
              <Typography variant="subtitle2" gutterBottom>
                Map
              </Typography>
              {coordinates ? (
                open && (
                  <DeviceMap
                    key={`${device.id}-${coordinates.lat}-${coordinates.lng}`}
                    lat={coordinates.lat}
                    lng={coordinates.lng}
                  />
                )
              ) : (
                <Typography variant="body2" color="text.secondary">
                  Location is not available
                </Typography>
              )}
            </Box>
          </Stack>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  )
}
