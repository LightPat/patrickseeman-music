import { getLatestVideos } from '@/lib/youtube';

export default async function YouTubeSection() {
  const videos = await getLatestVideos(8);

  return (
    <section id="youtube" className="py-16 border-t border-zinc-800/60">
      <h2 className="section-header">Latest from YouTube</h2>
      {videos.length === 0 ? (
        <p className="text-zinc-400">No recent videos found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {videos.map((video) => (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-zinc-900/80 border border-zinc-700/60 rounded-lg overflow-hidden hover:border-accent/40 transition-all"
            >
              <div
                className={`relative bg-zinc-800 ${video.isShort ? 'aspect-[9/16] max-h-[28rem] mx-auto' : 'aspect-video'}`}
              >
                {video.thumbnail && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className={`w-full h-full ${video.isShort ? 'object-contain' : 'object-cover'}`}
                  />
                )}
              </div>
              <div className="p-4">
                <h3 className="font-medium line-clamp-2 group-hover:text-accent transition-colors">
                  {video.title}
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  {new Date(video.published).toLocaleDateString()}
                  {video.isShort && <span className="ml-2 text-accent">Short</span>}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}
      <div className="mt-8 text-center">
        <a
          href="https://www.youtube.com/@PatrickSeeman"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline font-medium"
        >
          View all on YouTube →
        </a>
      </div>
    </section>
  );
}
