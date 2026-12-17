import { getBands } from '@/lib/repertoire';

export default async function Connect() {
  const bands = await getBands();

  const links = [
    { name: 'YouTube', url: 'https://www.youtube.com/@PatrickSeeman' },
    { name: 'Instagram', url: 'https://www.instagram.com/patrickseeman/' },
    { name: 'Facebook (Guitar)', url: 'https://www.facebook.com/patrickseemanguitar/' },
    { name: 'BandMix', url: 'https://www.bandmix.com/patrickseeman/' },
    { name: 'Email', url: 'mailto:music@patrickseeman.com' },
  ];

  return (
    <section id="connect" className="py-16 border-t border-zinc-800">
      <h2 className="text-3xl font-bold mb-8">Connect</h2>
      <div className="flex flex-wrap gap-3 mb-8">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target={link.url.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="bg-zinc-800 hover:bg-zinc-700 px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
          >
            {link.name}
          </a>
        ))}
      </div>
      {bands.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Current Bands</h3>
          <div className="flex flex-wrap gap-3">
            {bands.map((band) =>
              band.link ? (
                <a
                  key={band.id}
                  href={band.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-zinc-800 hover:bg-zinc-700 px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
                >
                  {band.name}
                </a>
              ) : null
            )}
          </div>
        </div>
      )}
    </section>
  );
}
