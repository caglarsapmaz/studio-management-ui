// Tarihleri yerel saate göre "2026-12-10" biçiminde verir (API'nin beklediği biçim).
export function toIsoDate(date) {
  return new Intl.DateTimeFormat('sv-SE').format(date);
}

// Aidat dönemi "2026-12" biçimindedir.
export function toPeriod(date) {
  return toIsoDate(date).slice(0, 7);
}

export function addDays(isoDate, days) {
  const date = new Date(`${isoDate}T12:00:00`);
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
}

export function addMonths(period, months) {
  const date = new Date(`${period}-15T12:00:00`);
  date.setMonth(date.getMonth() + months);
  return toPeriod(date);
}

export function formatShortDate(isoDate) {
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(`${isoDate}T12:00:00`));
}

export function formatLongDate(isoDate) {
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    weekday: 'long'
  }).format(new Date(`${isoDate}T12:00:00`));
}

export function formatPeriod(period) {
  return new Intl.DateTimeFormat('tr-TR', {
    month: 'long',
    year: 'numeric'
  }).format(new Date(`${period}-01T12:00:00`));
}

const money = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  maximumFractionDigits: 2
});

export function formatMoney(amount) {
  return money.format(amount);
}

export function initial(name) {
  return name.charAt(0).toLocaleUpperCase('tr-TR');
}
