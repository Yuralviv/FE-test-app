function parseCoordinate(value) {
  if (typeof value === 'number' && !Number.isNaN(value)) {
    return value
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    return Number.isNaN(parsed) ? null : parsed
  }

  return null
}

export function getDeviceCoordinates(geo) {
  if (!geo || typeof geo !== 'object') {
    return null
  }

  const lat = parseCoordinate(geo.lat)
  const lng = parseCoordinate(geo.lng)

  if (lat == null || lng == null) {
    return null
  }

  return { lat, lng }
}

export function hasValidGeo(geo) {
  return getDeviceCoordinates(geo) != null
}
