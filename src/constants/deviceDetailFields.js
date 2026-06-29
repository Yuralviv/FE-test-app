function formatDate(value) {
  if (!value) return '—'

  return new Date(value).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function formatBoolean(value) {
  if (typeof value !== 'boolean') return '—'
  return value ? 'Yes' : 'No'
}

function formatNumber(value, suffix = '') {
  if (typeof value !== 'number' || Number.isNaN(value)) return '—'
  return `${value}${suffix}`
}

export const DEVICE_DETAIL_FIELDS = [
  { id: 'id', label: 'ID', getValue: (device) => device.id },
  { id: 'iccid', label: 'ICCID', getValue: (device) => device.iccid },
  { id: 'imei', label: 'IMEI', getValue: (device) => device.imei },
  { id: 'deviceModel', label: 'Model', getValue: (device) => device.deviceModel },
  { id: 'motorType', label: 'Motor type', getValue: (device) => device.motorType },
  { id: 'batteryType', label: 'Battery type', getValue: (device) => device.batteryType },
  {
    id: 'batteryState.level',
    label: 'Battery level',
    getValue: (device) => formatNumber(device.batteryState?.level, '%'),
  },
  {
    id: 'batteryState.charging',
    label: 'Charging',
    getValue: (device) => formatBoolean(device.batteryState?.charging),
  },
  {
    id: 'geo.lat',
    label: 'Latitude',
    getValue: (device) => formatNumber(device.geo?.lat),
  },
  {
    id: 'geo.lng',
    label: 'Longitude',
    getValue: (device) => formatNumber(device.geo?.lng),
  },
  {
    id: 'createdAt',
    label: 'Created at',
    getValue: (device) => formatDate(device.createdAt),
  },
  {
    id: 'updatedAt',
    label: 'Updated at',
    getValue: (device) => formatDate(device.updatedAt),
  },
]
