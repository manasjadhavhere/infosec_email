// ============================================================
// EDITABLE SCHEDULES DATA
// Mon–Sat, Jan 1 2026 – Apr 6 2026
// Random 8-hour shifts: 9–6, 10–7, 11–7, 8–5, 9–5, 10–6, 8–4, 11–8
// ============================================================

function generateSchedules() {
  const slots = [
    { start: "09:00", end: "18:00", label: "9:00 AM – 6:00 PM" },
    { start: "10:00", end: "18:00", label: "10:00 AM – 6:00 PM" },
    { start: "11:00", end: "19:00", label: "11:00 AM – 7:00 PM" },
    { start: "08:00", end: "16:00", label: "8:00 AM – 4:00 PM" },
    { start: "09:00", end: "17:00", label: "9:00 AM – 5:00 PM" },
    { start: "10:00", end: "19:00", label: "10:00 AM – 7:00 PM" },
    { start: "08:00", end: "17:00", label: "8:00 AM – 5:00 PM" },
    { start: "11:00", end: "20:00", label: "11:00 AM – 8:00 PM" },
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const start = new Date("2026-01-01");
  const end   = new Date("2026-04-06");

  // Simple deterministic pseudo-random so output is consistent
  let seed = 7;
  function rand() {
    seed = (seed * 1664525 + 1013904223) & 0xffffffff;
    return Math.abs(seed) / 0x7fffffff;
  }

  const schedules = [];
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dow = d.getDay();
    if (dow === 0) continue; // skip Sunday

    const dateStr = d.toISOString().split("T")[0];
    const slot    = slots[Math.floor(rand() * slots.length)];

    schedules.push({
      date:   dateStr,
      day:    dayNames[dow],
      start:  slot.start,
      end:    slot.end,
      label:  slot.label,
      status: "active"
    });
  }

  return schedules;
}

const schedules = generateSchedules();
module.exports = schedules;
