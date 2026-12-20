export const DHAKA_TIMEZONE = 'Asia/Dhaka'

/**
 * Formats an event ticket price in BDT (৳).
 * Free events (0 or negative) always return "Free", never "$0" or "৳0".
 */
export function formatPriceBDT(amount: number | string | null | undefined): string {
  const numeric = typeof amount === 'string' ? parseFloat(amount) : Number(amount ?? 0)
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return 'Free'
  }
  const formatted = new Intl.NumberFormat('en-BD', {
    maximumFractionDigits: Number.isInteger(numeric) ? 0 : 2,
    minimumFractionDigits: Number.isInteger(numeric) ? 0 : 2,
  }).format(numeric)
  return `৳${formatted}`
}

/**
 * Formats an aggregate monetary figure (e.g. dashboard revenue / spend) in BDT (৳).
 * Displays "৳0" when zero.
 */
export function formatAmountBDT(amount: number | string | null | undefined): string {
  const numeric = typeof amount === 'string' ? parseFloat(amount) : Number(amount ?? 0)
  const safe = Number.isFinite(numeric) ? Math.max(0, numeric) : 0
  const formatted = new Intl.NumberFormat('en-BD', {
    maximumFractionDigits: Number.isInteger(safe) ? 0 : 2,
    minimumFractionDigits: Number.isInteger(safe) ? 0 : 2,
  }).format(safe)
  return `৳${formatted}`
}

/**
 * Formats an ISO date string into Dhaka local date (consistent across SSR and browser).
 */
export function formatEventDate(
  dateInput: string | Date,
  options?: { includeWeekday?: boolean; shortMonth?: boolean }
): string {
  const dateObj = typeof dateInput === 'string' ? new Date(dateInput) : dateInput
  if (Number.isNaN(dateObj.getTime())) return 'Date TBA'

  return new Intl.DateTimeFormat('en-US', {
    timeZone: DHAKA_TIMEZONE,
    weekday: options?.includeWeekday ? 'short' : undefined,
    month: options?.shortMonth === false ? 'long' : 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(dateObj)
}

/**
 * Extracts compact month/day badge parts in Dhaka local time.
 */
export function formatEventDateBadge(dateInput: string | Date): { month: string; day: string } {
  const dateObj = typeof dateInput === 'string' ? new Date(dateInput) : dateInput
  if (Number.isNaN(dateObj.getTime())) {
    return { month: 'TBA', day: '--' }
  }
  const month = new Intl.DateTimeFormat('en-US', {
    timeZone: DHAKA_TIMEZONE,
    month: 'short',
  })
    .format(dateObj)
    .toUpperCase()
  const day = new Intl.DateTimeFormat('en-US', {
    timeZone: DHAKA_TIMEZONE,
    day: '2-digit',
  }).format(dateObj)

  return { month, day }
}

/**
 * Converts a 24-hour "HH:mm" string to "h:mm AM/PM".
 */
export function formatTimeFromHHMM(hhmm: string): string {
  const match = /^(\d{1,2}):(\d{2})$/.exec(hhmm.trim())
  if (!match) return hhmm
  const hours24 = parseInt(match[1], 10)
  const minutes = match[2]
  const period = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12
  return `${hours12}:${minutes} ${period}`
}

/**
 * Formats an event's real stored time in Dhaka timezone (e.g. "7:00 PM" or "7:00 PM – 10:00 PM").
 */
export function formatEventTime(
  dateInput: string | Date,
  endTime?: string | null
): string {
  const dateObj = typeof dateInput === 'string' ? new Date(dateInput) : dateInput
  if (Number.isNaN(dateObj.getTime())) return 'Time TBA'

  const startFormatted = new Intl.DateTimeFormat('en-US', {
    timeZone: DHAKA_TIMEZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(dateObj)

  if (endTime && endTime.trim()) {
    return `${startFormatted} – ${formatTimeFromHHMM(endTime)}`
  }
  return startFormatted
}

/**
 * Extracts YYYY-MM-DD in Asia/Dhaka for <input type="date">.
 */
export function extractDhakaDateInput(dateInput: string | Date): string {
  const dateObj = typeof dateInput === 'string' ? new Date(dateInput) : dateInput
  if (Number.isNaN(dateObj.getTime())) return ''

  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: DHAKA_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(dateObj)

  const year = parts.find((p) => p.type === 'year')?.value ?? ''
  const month = parts.find((p) => p.type === 'month')?.value ?? ''
  const day = parts.find((p) => p.type === 'day')?.value ?? ''
  return year && month && day ? `${year}-${month}-${day}` : ''
}

/**
 * Extracts HH:mm (24-hour) in Asia/Dhaka for <input type="time">.
 */
export function extractDhakaTimeInput(dateInput: string | Date): string {
  const dateObj = typeof dateInput === 'string' ? new Date(dateInput) : dateInput
  if (Number.isNaN(dateObj.getTime())) return ''

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: DHAKA_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(dateObj)

  const hour = parts.find((p) => p.type === 'hour')?.value ?? ''
  const minute = parts.find((p) => p.type === 'minute')?.value ?? ''
  if (!hour || !minute) return ''
  const normalizedHour = hour === '24' ? '00' : hour
  return `${normalizedHour}:${minute}`
}

/**
 * Combines a YYYY-MM-DD date string and HH:mm time string (Asia/Dhaka UTC+06:00) into an ISO UTC string.
 */
export function combineDhakaDateTimeToISO(dateStr: string, timeStr: string): string {
  const safeTime = timeStr && /^\d{2}:\d{2}$/.test(timeStr) ? timeStr : '00:00'
  const parsed = new Date(`${dateStr}T${safeTime}:00+06:00`)
  if (Number.isNaN(parsed.getTime())) {
    return new Date(`${dateStr}T${safeTime}:00`).toISOString()
  }
  return parsed.toISOString()
}

const ALLOWED_IMAGE_HOSTS = new Set([
  'images.unsplash.com',
  'i.ibb.co',
  'lh3.googleusercontent.com',
])

export function isOptimizableImageSrc(src: string | null | undefined): boolean {
  if (!src) return false
  if (src.startsWith('/')) return true
  try {
    const parsed = new URL(src)
    return parsed.protocol === 'https:' && ALLOWED_IMAGE_HOSTS.has(parsed.hostname)
  } catch {
    return false
  }
}

export const FALLBACK_EVENT_IMAGE = '/images/hero-1.jpg'

