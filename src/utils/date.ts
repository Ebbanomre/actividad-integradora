export function getDateKey(dateInput?: string | Date) {
  const date = dateInput ? new Date(dateInput) : new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function isSameMonth(dateInput: string | Date, monthDate = new Date()) {
  const date = new Date(dateInput);

  return (
    date.getFullYear() === monthDate.getFullYear() &&
    date.getMonth() === monthDate.getMonth()
  );
}

export function formatReadableDate(dateInput?: string | Date) {
  const date = dateInput ? new Date(dateInput) : new Date();

  return new Intl.DateTimeFormat('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatReadableMonth(dateInput?: string | Date) {
  const date = dateInput ? new Date(dateInput) : new Date();

  return new Intl.DateTimeFormat('es-MX', {
    month: 'long',
    year: 'numeric',
  }).format(date);
}