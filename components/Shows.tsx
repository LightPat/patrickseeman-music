import { getUpcomingShows } from '@/lib/calendar';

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

export default async function Shows() {
  const shows = await getUpcomingShows();

  return (
    <section id="shows" className="py-16 border-t border-zinc-800/60">
      <h2 className="section-header">Upcoming Shows</h2>
      {shows.length === 0 ? (
        <p className="text-zinc-400">No upcoming shows at the moment. Check back soon!</p>
      ) : (
        <div className="space-y-4">
          {shows.map((show) => {
            const dateStr = formatInEastern(show.start, {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            });
            const timeStr = formatInEastern(show.start, {
              hour: 'numeric',
              minute: '2-digit',
              hour12: true,
            });
            const hasLocation = Boolean(show.location);
            const card = (
              <div className="bg-zinc-900/80 border border-zinc-700/60 rounded-lg p-4 sm:p-5 hover:border-accent/40 hover:bg-zinc-900 transition-all">
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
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
                    <div className="text-accent font-medium whitespace-nowrap">{timeStr} ET</div>
                  </div>
                </div>
                {show.location && (
                  <p className="mt-2 text-sm text-zinc-500">{show.location}</p>
                )}
                {hasLocation && (
                  <p className="mt-2 text-xs text-accent/80">Tap for directions</p>
                )}
              </div>
            );

            return hasLocation ? (
              <a
                key={show.id}
                href={mapsUrl(show.location!)}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {card}
              </a>
            ) : (
              <div key={show.id}>{card}</div>
            );
          })}
        </div>
      )}
    </section>
  );
}
