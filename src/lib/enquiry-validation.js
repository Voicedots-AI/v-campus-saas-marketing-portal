export const MAX_COUNT = Number.MAX_SAFE_INTEGER;

function localParts(instant, timezone) {
  return Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(instant).map(part => [part.type, part.value]));
}

export function dateInTimezone(timezone, now = new Date()) {
  const parts = localParts(now, timezone);
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function validatePhone(value) {
  if (!value.trim()) return undefined;
  const digits = value.replace(/\D/g, '');
  return /^\+?[\d\s().-]+$/.test(value.trim()) && digits.length >= 7 && digits.length <= 15
    ? undefined : 'Enter a phone number with 7–15 digits, including the country code. Spaces, brackets and hyphens are allowed.';
}

export function validateCount(value) {
  if (!value.trim()) return undefined;
  const number = Number(value);
  return Number.isSafeInteger(number) && number >= 0
    ? undefined : `Enter a whole number from 0 to ${MAX_COUNT.toLocaleString('en-US')}.`;
}

export function validatePreferredSchedule(date, time, timezone, now = new Date()) {
  if (!date && !time) return {};
  if (date && !time) return { preferredTime: 'Add a time for your preferred date.' };
  if (time && !date) return { preferredDate: 'Add a date for your preferred time.' };
  const errors = {};
  let today;
  try { today = dateInTimezone(timezone, now); }
  catch { return { timezone: 'Choose a valid timezone.' }; }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today) {
    return { preferredDate: 'Choose today or a future date in your selected timezone.' };
  }
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    return { preferredTime: 'Choose a valid time.' };
  }
  const wallTime = Date.parse(`${date}T${time}:00Z`);
  if (!Number.isFinite(wallTime) || new Date(wallTime).toISOString().slice(0, 10) !== date) {
    return { preferredDate: 'Choose a valid date.' };
  }
  // Find actual instants for this wall time, including offsets on both sides
  // of a daylight-saving transition. A skipped clock time has no candidates.
  const candidates = new Set();
  for (const hours of [-36, -12, 0, 12, 36]) {
    const sample = wallTime + hours * 3600000;
    const parts = localParts(new Date(sample), timezone);
    const local = Date.parse(`${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}Z`);
    const candidate = wallTime - (local - sample);
    const actual = localParts(new Date(candidate), timezone);
    if (`${actual.year}-${actual.month}-${actual.day}T${actual.hour}:${actual.minute}` === `${date}T${time}`) candidates.add(candidate);
  }
  if (!candidates.size) errors.preferredTime = 'This time is unavailable because the clocks change. Choose another time.';
  else if (![...candidates].some(instant => instant > now.getTime())) errors.preferredTime = 'Choose a future time in your selected timezone.';
  return errors;
}
