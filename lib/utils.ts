// lib/utils.ts

export function formatDate(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  };
  return new Intl.DateTimeFormat("en-GB", options)
    .format(date)
    .replace(/ /g, "-"); // e.g., 30-Jul-2025
}

export function generateEventId(): string {
  const now = new Date();
  const month = now.toLocaleString("en-US", { month: "short" }).toUpperCase();
  const year = now.getFullYear();
  const randomChars = Math.random().toString(36).substring(2, 5).toUpperCase(); // 3 random alphanumeric chars

  return `EVT-${month}${year}-${randomChars}`; // EVT-JUL2025-X4T
}

export function getEventStatus(
  eventDate: Date
): "UPCOMING" | "ONGOING" | "COMPLETED" {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize to start of day

  const eventDay = new Date(eventDate);
  eventDay.setHours(0, 0, 0, 0); // Normalize to start of day

  if (eventDay.getTime() > today.getTime()) {
    return "UPCOMING"; // Event is in the future [cite: 43]
  } else if (eventDay.getTime() === today.getTime()) {
    return "ONGOING"; // Event is today [cite: 44]
  } else {
    return "COMPLETED"; // Event has passed [cite: 45]
  }
}
