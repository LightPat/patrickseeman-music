const originals = [
  {
    id: 'h-d_J1ZKGIU',
    title: 'Heat Scream',
    url: 'https://youtu.be/h-d_J1ZKGIU',
    thumbnail: 'https://i.ytimg.com/vi/h-d_J1ZKGIU/hqdefault.jpg',
  },
  {
    id: 'pAJp8XbPdrM',
    title: 'Unhurried',
    url: 'https://youtu.be/pAJp8XbPdrM',
    thumbnail: 'https://i.ytimg.com/vi/pAJp8XbPdrM/hqdefault.jpg',
  },
];

export default function Originals() {
  return (
    <section id="originals" className="py-10 sm:py-16 border-t border-zinc-800/60">
      <h2 className="section-header">Originals</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
        {originals.map((video) => (
          <a
            key={video.id}
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block bg-zinc-900/80 border border-zinc-700/60 rounded-lg overflow-hidden hover:border-accent/40 transition-all"
          >
            <div className="relative aspect-video bg-zinc-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3">
              <h3 className="font-medium text-sm line-clamp-2 group-hover:text-accent transition-colors">
                {video.title}
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
