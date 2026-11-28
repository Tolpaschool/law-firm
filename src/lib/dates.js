function locale(lang) {
  return lang === "ar" ? "ar-SA-u-ca-gregory" : "en-GB";
}

export function toDateString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayString() {
  return toDateString(new Date());
}

export function daysUntil(dateString) {
  const target = new Date(`${dateString}T00:00:00`);
  const today = new Date(`${todayString()}T00:00:00`);
  return Math.round((target - today) / 86400000);
}

export function formatDate(dateString, lang) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString(locale(lang), {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatDateShort(dateString, lang) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString(locale(lang), {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function monthLabel(year, month, lang) {
  return new Date(year, month, 1).toLocaleDateString(locale(lang), {
    month: "long",
    year: "numeric",
  });
}

export function monthRange(year, month) {
  return {
    from: toDateString(new Date(year, month, 1)),
    to: toDateString(new Date(year, month + 1, 0)),
  };
}