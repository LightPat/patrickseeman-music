import { getBands } from '@/lib/repertoire';

export default async function Repertoire() {
  const bands = await getBands();

  if (bands.length === 0) {
    return null;
  }

  return (
    <section id="repertoire" className="py-16 border-t border-zinc-800">
      <h2 className="text-3xl font-bold mb-8">Repertoire</h2>
      <div className="space-y-10">
        {bands.map((band) => (
          <div key={band.id}>
            <h3 className="text-2xl font-semibold mb-4 flex items-center gap-3">
              {band.name}
              {band.link && (
                <a
                  href={band.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-accent hover:underline font-normal"
                >
                  Visit site
                </a>
              )}
            </h3>
            {band.songs.length === 0 ? (
              <p className="text-zinc-500">No songs listed yet.</p>
            ) : (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-zinc-300">
                {band.songs.map((song, i) => (
                  <li key={i} className="py-1 border-b border-zinc-800/50">
                    {song}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
