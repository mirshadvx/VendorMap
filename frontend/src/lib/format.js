const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
})

/** Format a number as Indian rupees, e.g. 1250 -> "₹1,250". */
export function formatINR(amount) {
  return inrFormatter.format(amount)
}

const availabilityLabels = {
  available: "Available now",
  limited: "Limited stock",
  closed: "Not available today",
}

export function availabilityLabel(availability) {
  return availabilityLabels[availability] ?? "Availability unknown"
}

const relativeFormatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" })

/** Format an ISO timestamp as a short relative time, e.g. "12 minutes ago". */
export function formatRelativeTime(isoString) {
  const timestamp = new Date(isoString).getTime()
  if (Number.isNaN(timestamp)) return "recently"

  const diffMinutes = Math.round((timestamp - Date.now()) / 60000)

  if (Math.abs(diffMinutes) < 1) return "just now"
  if (Math.abs(diffMinutes) < 60) {
    return relativeFormatter.format(diffMinutes, "minute").replace(" ago", " ago")
  }

  const diffHours = Math.round(diffMinutes / 60)
  if (Math.abs(diffHours) < 24) return relativeFormatter.format(diffHours, "hour")

  const diffDays = Math.round(diffHours / 24)
  return relativeFormatter.format(diffDays, "day")
}

/** Haversine distance in kilometres between two { latitude, longitude } points. */
export function distanceInKm(from, to) {
  if (!from || !to) return null
  const toRad = (deg) => (deg * Math.PI) / 180
  const earthRadiusKm = 6371
  const dLat = toRad(to.latitude - from.latitude)
  const dLon = toRad(to.longitude - from.longitude)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.latitude)) *
      Math.cos(toRad(to.latitude)) *
      Math.sin(dLon / 2) ** 2
  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

/** Human friendly approximate distance, e.g. "1.8 km" or "420 m". */
export function formatDistance(km) {
  if (km == null) return null
  if (km < 1) return `${Math.max(50, Math.round(km * 1000 / 50) * 50)} m`
  return `${km.toFixed(1)} km`
}
