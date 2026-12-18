import { getUpcomingShows } from '@/lib/calendar';
import ShowsClient from './ShowsClient';

export default async function Shows() {
  const shows = await getUpcomingShows();

  return (
    <section id="shows" className="py-10 sm:py-16 border-t border-zinc-800/60">
      <h2 className="section-header">Upcoming Shows</h2>
      <ShowsClient shows={shows} />
    </section>
  );
}
