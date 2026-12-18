import { getBands } from '@/lib/repertoire';

export default async function Repertoire() {
  const bands = await getBands();

  if (bands.length === 0) {
    return null;
  }

  return (
    <section id="repertoire" className="py-16 border-t border-zinc-800/60">
      <h2 className="section-header">Repertoire</h2>
      <div className="space-y-6">
        {bands.map((band) => (
          <details
            key={band.id}
            className="group bg-zinc-900/60 border border-zinc-700/50 rounded-lg overflow-hidden"
            open={bands.length === 1}
          >
            <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer list-none hover:bg-zinc-800/50 transition-colors">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-semibold">{band.name}</h3>
                <span className="text-xs text-zinc-500">{band.songs.length} songs</span>
              </div>
              <div className="flex items-center gap-3">
                {band.link && (
                  <a
                    href={band.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-accent hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Visit site
                  </a>
                )}
                <span className="text-zinc-500 group-open:rotate-180 transition-transform">
                  ▾
                </span>
              </div>
            </summary>
            {band.songs.length === 0 ? (
              <p className="px-5 pb-5 text-zinc-500">No songs listed yet.</p>
            ) : (
              <ul className="max-h-80 overflow-y-auto px-5 pb-5 pt-1 columns-1 sm:columns-2 lg:columns-3 gap-x-6 text-zinc-300 text-sm">
                {band.songs.map((song, i) => (
                  <li key={i} className="py-1.5 border-b border-zinc-800/40 break-inside-avoid">
                    {song}
                  </li>
                ))}
              </ul>
            )}
          </details>
        ))}
      </div>
    </section>
  );
}
