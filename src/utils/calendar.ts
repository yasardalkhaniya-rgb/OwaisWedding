import { weddingConfig, type WeddingEvent } from "../data/weddingConfig";

function toIcsUtc(isoDate: string): string {
  const date = new Date(isoDate);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    date.getUTCFullYear().toString() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    "T" +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    "Z"
  );
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function buildGoogleCalendarUrl(event: WeddingEvent): string {
  const title = `${weddingConfig.couple.groomFirstName} & ${weddingConfig.couple.brideFirstName} — ${event.label}`;
  const details = `${event.subtitle} (${event.timeDisplay})\n\n${event.etiquetteNote}\n\nGoogle Maps: ${event.mapsUrl}\nWith blessings from the Petiwala Family.`;
  const start = toIcsUtc(event.isoStart);
  const end = toIcsUtc(event.isoEnd);

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${start}/${end}`,
    details,
    location: `${event.venueName}, ${event.venueFullAddress}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(event: WeddingEvent): void {
  const title = `${weddingConfig.couple.groomFirstName} & ${weddingConfig.couple.brideFirstName} — ${event.label}`;
  const description = `${event.subtitle} (${event.timeDisplay}). ${event.etiquetteNote} Maps: ${event.mapsUrl}`;
  const uid = `${event.id}-owais-fatima-2027@petiwalawedding`;

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Owais & Fatima Wedding//Nikah & Walima//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${toIcsUtc(new Date().toISOString())}`,
    `DTSTART:${toIcsUtc(event.isoStart)}`,
    `DTEND:${toIcsUtc(event.isoEnd)}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(`${event.venueName}, ${event.venueFullAddress}`)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeIcsText(`Reminder: ${title} starts in 2 hours`)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Owais-Fatima-${event.id}-2027.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function isPlaceholderPhone(phone: string): boolean {
  return /x/i.test(phone) || phone.replace(/\D/g, "").length < 8;
}

export function sanitizeDialNumber(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}

export function sanitizeWhatsAppDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}
