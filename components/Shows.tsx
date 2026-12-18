import { getUpcomingShows } from '@/lib/calendar';

const TIMEZONE = 'America/New_York';

function formatInEastern(iso: string, options: Intl.DateTimeFormatOptions): string {
  return new Date(iso).toLocaleString('en-US', {
    ...options,
    timeZone: TIMEZONE,
  });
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
            return (
              <div
                key={show.id}
                className="bg-zinc-900/80 border border-zinc-700/60 rounded-lg p-5 hover:border-accent/40 hover:bg-zinc-900 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold">{show.title}</h3>
                    {show.band && (
                      <span className="inline-block mt-1 text-xs font-medium bg-accent/20 text-accent px-2 py-0.5 rounded">
                        {show.band}
                      </span>
                    )}
                  </div>
                  <div className="text-right text-sm text-zinc-300 sm:text-base">
                    <div>{dateStr}</div>
                    <div className="text-accent font-medium">{timeStr} ET</div>
                  </div>
                </div>
                {show.location && (
                  <p className="mt-2 text-sm text-zinc-500">{show.location}</p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
