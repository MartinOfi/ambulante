const METERS_IN_KM = 1000;
const DEFAULT_CURRENCY = "ARS";
const LOCALE = "es-AR";

const PRICE_FORMAT_CACHE = new Map<string, Intl.NumberFormat>();

export function formatDistance(meters: number): string {
  if (meters < METERS_IN_KM) return `${Math.round(meters)} m`;
  return `${(meters / METERS_IN_KM).toFixed(1)} km`;
}

export function formatPrice(amount: number, currency: string = DEFAULT_CURRENCY): string {
  let fmt = PRICE_FORMAT_CACHE.get(currency);
  if (fmt === undefined) {
    fmt = new Intl.NumberFormat(LOCALE, { style: "currency", currency, maximumFractionDigits: 0 });
    PRICE_FORMAT_CACHE.set(currency, fmt);
  }
  return fmt.format(amount);
}

const RELATIVE_TIME_THRESHOLDS = {
  justNow: 30_000,
  oneMinute: 60_000,
  oneHour: 3_600_000,
  oneDay: 86_400_000,
} as const;

/**
 * Human-friendly Spanish-AR relative time. Always relative to `now` (defaults to Date.now()).
 * Used for order timestamps ("hace 5 min", "ahora", "hace 2 hs", "hace 3 días").
 */
export function formatRelativeTime(iso: string, now: number = Date.now()): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const deltaMs = Math.max(0, now - then);

  if (deltaMs < RELATIVE_TIME_THRESHOLDS.justNow) return "ahora";
  if (deltaMs < RELATIVE_TIME_THRESHOLDS.oneHour) {
    const minutes = Math.floor(deltaMs / RELATIVE_TIME_THRESHOLDS.oneMinute);
    return `hace ${minutes} min`;
  }
  if (deltaMs < RELATIVE_TIME_THRESHOLDS.oneDay) {
    const hours = Math.floor(deltaMs / RELATIVE_TIME_THRESHOLDS.oneHour);
    return `hace ${hours} h`;
  }
  const days = Math.floor(deltaMs / RELATIVE_TIME_THRESHOLDS.oneDay);
  return days === 1 ? "hace 1 día" : `hace ${days} días`;
}

/** HH:mm en zona horaria local (es-AR). Útil para timestamps absolutos del timeline. */
export function formatClockTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(LOCALE, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}
