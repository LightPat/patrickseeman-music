import { getUpcomingShows } from '@/lib/calendar';
import { format, parseISO } from 'date-fns';

function formatShowTitle(band: string, title: string, location?: string): string {
  if (!location) return title;

  // Try to extract a short venue name (first part before comma or full if short)
  const venue = location.split(',')[0].trim();
  const shortVenue = venue.length > 40 ? venue.slice(0, 37) + '…' : venue;

  // Prefer "Band @ Venue" when it looks cleaner than the raw calendar title
  if (title.toLowerCase().includes(band.toLowerCase()) || title.toLowerCase().includes('show') || title.length < 20) {
    return `${band} @ ${shortVenue}`;
  }
  return title;
}

export default async function Shows() {
  const shows = await getUpcomingShows();

  return (
    <section id="shows" className="py-16 border-t border-zinc-800">
      <h2 className="text-3xl font-bold mb-8">Upcoming Shows</h2>
      {shows.length === 0 ? (
        <p className="text-zinc-400">No upcoming shows at the moment. Check back soon!</p>
      ) : (
        <div className="space-y-4">
          {shows.map((show) => {
            const displayTitle = formatShowTitle(show.band, show.title, show.location);
            return (
              <div
                key={show.id}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-5 hover:border-zinc-700 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold">{displayTitle}</h3>
                    {show.band && displayTitle !== show.title && (
                      <span className="inline-block mt-1 text-xs font-medium bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded">
                        {show.band}
                      </span>
                    )}
                  </div>
                  <div className="text-right text-sm text-zinc-400 sm:text-base">
                    <div>{format(parseISO(show.start), 'EEE, MMM d, yyyy')}</div>
                    <div>{format(parseISO(show.start), 'h:mm a')}</div>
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
