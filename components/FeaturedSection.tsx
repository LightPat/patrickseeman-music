const featuredVideos = [
  {
    title: 'Through the Fire and Flames – Herman’s first fast solo',
    embedUrl: 'https://www.youtube.com/embed/LcSRCuFuois',
  },
  {
    title: 'Tornado of Souls solo – Megadeth',
    embedUrl: 'https://www.youtube.com/embed/2y5GLu8c2DI',
  },
];

export default function FeaturedSection() {
  return (
    <section className="py-10 sm:py-16 border-t border-zinc-800/60 text-center">
      <h2 className="section-header">Featured</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto justify-items-center">
        {featuredVideos.map((video, index) => (
          <div
            key={video.embedUrl}
            className={`w-full max-w-xs overflow-hidden rounded-xl border border-zinc-700/60 bg-zinc-900/80 ${
              index === 1 ? 'hidden md:block' : ''
            }`}
          >
            <div className="aspect-[9/16]">
              <iframe
                src={video.embedUrl}
                title={video.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
