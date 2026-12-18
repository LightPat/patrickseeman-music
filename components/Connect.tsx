import { getBands } from '@/lib/repertoire';

const emojiIcons: Record<string, { emoji: string; color: string }> = {
  YouTube: { emoji: '▶️', color: 'text-red-500' },
  Instagram: { emoji: '📸', color: 'text-pink-500' },
  Facebook: { emoji: '👍', color: 'text-blue-500' },
  BandMix: { emoji: '🎸', color: 'text-amber-400' },
  Email: { emoji: '✉️', color: 'text-emerald-400' },
  'Bounce!': { emoji: '🎉', color: 'text-purple-400' },
  'Civic Summer': { emoji: '☀️', color: 'text-yellow-400' },
};

export default async function Connect() {
  const bands = await getBands();

  const links = [
    { name: 'YouTube', url: 'https://www.youtube.com/@PatrickSeeman' },
    { name: 'Instagram', url: 'https://www.instagram.com/patrickseeman/' },
    { name: 'Facebook', url: 'https://www.facebook.com/patrickseemanguitar/' },
    { name: 'BandMix', url: 'https://www.bandmix.com/patrickseeman/' },
    { name: 'Email', url: 'mailto:music@patrickseeman.com' },
  ];

  return (
    <section id="connect" className="py-16 border-t border-zinc-800/60">
      <h2 className="section-header">Connect</h2>
      <div className="flex flex-wrap gap-3 mb-8">
        {links.map((link) => {
          const icon = emojiIcons[link.name] || { emoji: '🔗', color: 'text-zinc-400' };
          return (
            <a
              key={link.name}
              href={link.url}
              target={link.url.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-accent/50 px-5 py-2.5 rounded-full text-sm font-medium transition-all"
            >
              <span className={`${icon.color} text-base`}>{icon.emoji}</span>
              {link.name}
            </a>
          );
        })}
      </div>
      {bands.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3 text-zinc-200">Current Bands</h3>
          <div className="flex flex-wrap gap-3">
            {bands.map((band) => {
              const icon = emojiIcons[band.name] || { emoji: '🎵', color: 'text-zinc-400' };
              return band.link ? (
                <a
                  key={band.id}
                  href={band.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-accent/50 px-5 py-2.5 rounded-full text-sm font-medium transition-all"
                >
                  <span className={`${icon.color} text-base`}>{icon.emoji}</span>
                  {band.name}
                </a>
              ) : null;
            })}
          </div>
        </div>
      )}
    </section>
  );
}
