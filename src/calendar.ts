const CN = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
const EN = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export interface CalendarDay {
  label: string;
  isToday: boolean;
  row: number; // 1-WEEKS
  col: number; // 1-7, Monday first
}

export interface CalendarView {
  days: CalendarDay[];
  monthCn: string;
  monthEn: string;
  year: number;
  postmark: string;
}

/** Weeks shown on the calendar, starting with the current one. */
export const WEEKS = 2;

/** WEEKS weeks of days, starting on the Monday of the current week. */
export function buildCalendar(today: Date = new Date()): CalendarView {
  const now = new Date(today);
  now.setHours(0, 0, 0, 0);
  const start = new Date(now);
  start.setDate(now.getDate() - ((now.getDay() + 6) % 7));

  const dates = Array.from({ length: WEEKS * 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });

  const label = (d: Date) => (d.getDate() === 1 ? `${d.getMonth() + 1}/1` : String(d.getDate()));
  const first = dates[0].getMonth();
  const last = dates[dates.length - 1].getMonth();

  return {
    days: dates.map((d, i) => ({
      label: label(d),
      isToday: d.getTime() === now.getTime(),
      row: Math.floor(i / 7) + 1,
      col: (i % 7) + 1,
    })),
    monthCn: first === last ? `${CN[first]}月` : `${CN[first]}月 — ${CN[last]}月`,
    monthEn: first === last ? EN[first] : `${EN[first]} — ${EN[last]}`,
    year: now.getFullYear(),
    postmark: `${EN[now.getMonth()]} ${now.getDate()}`,
  };
}
