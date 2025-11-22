const event = {
  title: "CS354 Homework 5",
  start: "2026-02-17T23:59:00-06:00",
  end: "2026-02-17T23:59:00-06:00",
  details: "Submit via Canvas"
};

function formatForGoogleCalendar(isoStr) {
  const d = new Date(isoStr);
  const pad = (n) => n.toString().padStart(2, "0");
  return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "T" + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds());
}

const startFormatted = formatForGoogleCalendar(event.start);
const endFormatted = formatForGoogleCalendar(event.end);
const titleEncoded = encodeURIComponent(event.title);
const detailsEncoded = encodeURIComponent(event.details);

const calendarURL = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${titleEncoded}&dates=${startFormatted}/${endFormatted}&details=${detailsEncoded}`;

const container = document.getElementById("event-container");
const link = document.createElement("a");
link.href = calendarURL;
link.target = "_blank";
link.textContent = "Add to Google Calendar";
container.appendChild(link);