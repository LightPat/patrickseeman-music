'use client';

import { useState } from 'react';
import type { Show } from '@/lib/calendar';

const TIMEZONE = 'America/New_York';

function formatInEastern(iso: string, options: Intl.DateTimeFormatOptions): string {
  return new Date(iso).toLocaleString('en-US', {
    ...options,
    timeZone: TIMEZONE,
  });
}

function mapsUrl(location: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(location)}`;
}

function getCalendarUrl(show: Show): string {
  const start = new Date(show.start);
  const end = show.end ? new Date(show.end) : new Date(start.getTime() + 2 * 60 * 60 * 1000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '') + 'Z';
  const dates = `${fmt(start)}/${fmt(end)}`;
  const text = encodeURIComponent(show.title);
  const location = show.location ? `&location=${encodeURIComponent(show.location)}` : '';
  const details = encodeURIComponent(`${show.band} show with Patrick Seeman`);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${dates}${location}&details=${details}`;
}

const CalendarIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

export default function ShowsClient({ shows }: { shows: Show[] }) {
  const [visibleCount, setVisibleCount] = useState(3);
  const visibleShows = shows.slice(0, visibleCount);
  const hasMore = visibleCount < shows.length;
  const hasExtra = visibleCount > 3;

  if (shows.length === 0) {
    return <p className="text-zinc-400">No upcoming shows at the moment. Check back soon!</p>;
  }

  return (
    <>
      <div className="space-y-4">
        {visibleShows.map((show) => {
          const dateStr = formatInEastern(show.start, {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });
          const startTimeStr = formatInEastern(show.start, {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          });
          const endTimeStr = show.end
            ? formatInEastern(show.end, {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true,
              })
            : null;
          const timeDisplay = endTimeStr && endTimeStr !== startTimeStr
            ? `${startTimeStr} – ${endTimeStr} ET`
            : `${startTimeStr} ET`;
          const hasLocation = Boolean(show.location);
          const calendarUrl = getCalendarUrl(show);

          return (
            <div
              key={show.id}
              className={`relative bg-zinc-900/80 border border-zinc-700/60 rounded-lg p-4 sm:p-5 transition-all ${
                hasLocation ? 'hover:border-accent/40 hover:bg-zinc-900 cursor-pointer' : ''
              }`}
              onClick={hasLocation ? () => window.open(mapsUrl(show.location!), '_blank', 'noopener,noreferrer') : undefined}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(calendarUrl, '_blank', 'noopener,noreferrer');
                }}
                className="absolute top-3 right-3 sm:top-auto sm:bottom-3 sm:right-3 flex items-center gap-1 text-zinc-400 hover:text-accent transition-colors z-10 p-1 rounded"
                aria-label="Add to calendar"
              >
                <CalendarIcon />
                <span className="hidden sm:inline text-xs font-medium">Add to calendar</span>
              </button>

              <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-2 pr-8 sm:pr-0">
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold leading-snug">{show.title}</h3>
                  {show.band && (
                    <span className="inline-block mt-1 text-xs font-medium bg-accent/20 text-accent px-2 py-0.5 rounded">
                      {show.band}
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-2 text-sm text-zinc-300 sm:flex-col sm:items-end sm:gap-0 sm:text-right sm:text-base">
                  <div className="whitespace-nowrap">{dateStr}</div>
                  <div className="text-accent font-medium whitespace-nowrap">{timeDisplay}</div>
                </div>
              </div>
              {show.location && (
                <p className="mt-2 text-sm text-zinc-500 pr-8 sm:pr-24">{show.location}</p>
              )}
            </div>
          );
        })}
      </div>

      {(hasMore || hasExtra) && (
        <div className="mt-6 flex justify-center gap-3">
          {hasExtra && (
            <button
              onClick={() => setVisibleCount(3)}
              className="inline-flex items-center bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-accent/50 px-5 py-2.5 rounded-full text-sm font-medium transition-all"
            >
              Show less
            </button>
          )}
          {hasMore && (
            <button
              onClick={() => setVisibleCount((c) => Math.min(c + 4, shows.length))}
              className="inline-flex items-center bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-accent/50 px-5 py-2.5 rounded-full text-sm font-medium transition-all"
            >
              Show more
            </button>
          )}
        </div>
      )}
    </>
  );
}
