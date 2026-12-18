import ICAL from 'ical.js';
import { addDays, addHours, isAfter } from 'date-fns';

const CALENDARS = [
  {
    name: 'Bounce!',
    url: 'https://calendar.google.com/calendar/ical/55f9e8e9419aa2eccc6f96cbd220729f69bb3fa0309e3b8523f94fd129857a7f%40group.calendar.google.com/public/basic.ics',
  },
  {
    name: 'Civic Summer',
    url: 'https://calendar.google.com/calendar/ical/ce4617233db6fe3a3d884dfa1e68c9b74bd5af44a0570807a25384efd3fa8018%40group.calendar.google.com/public/basic.ics',
  },
];

export interface Show {
  id: string;
  title: string;
  start: string; // ISO
  end?: string;
  location?: string;
  band: string;
}

async function fetchAndParseCalendar(url: string, band: string): Promise<Show[]> {
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`Failed to fetch ${band} calendar`);
    const text = await res.text();
    const jcalData = ICAL.parse(text);
    const comp = new ICAL.Component(jcalData);
    const vevents = comp.getAllSubcomponents('vevent');

    const now = new Date();
    const futureCutoff = addDays(now, 365); // look ahead 1 year

    return vevents
      .map((vevent) => {
        const event = new ICAL.Event(vevent);
        const start = event.startDate.toJSDate();
        const end = event.endDate?.toJSDate();
        const relevant = end || start;
        // Keep if (end or start) + 4 hours is still in the future
        if (!isAfter(addHours(relevant, 4), now) || isAfter(start, futureCutoff)) return null;

        return {
          id: `${band}-${event.uid}`,
          title: event.summary || 'Untitled Event',
          start: start.toISOString(),
          end: end?.toISOString(),
          location: event.location || undefined,
          band,
        };
      })
      .filter(Boolean) as Show[];
  } catch (error) {
    console.error(`Error fetching ${band} calendar:`, error);
    return [];
  }
}

export async function getUpcomingShows(): Promise<Show[]> {
  const allShows = await Promise.all(
    CALENDARS.map((cal) => fetchAndParseCalendar(cal.url, cal.name))
  );
  const flat = allShows.flat();
  return flat.sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
}
