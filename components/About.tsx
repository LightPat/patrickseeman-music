export default function About() {
  return (
    <section id="about" className="py-10 sm:py-16 border-t border-zinc-800/60">
      <h2 className="section-header">About</h2>
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1 prose prose-invert max-w-none text-zinc-300 leading-relaxed space-y-4">
          <p>
            Patrick Seeman is a guitarist based in the Cleveland / Akron area specializing in melodic metal, rock, and worship.
          </p>
          <p>
            He writes and performs original material, takes on session work, and regularly plays with two cover bands: <strong>Bounce!</strong> (party / 80s) and <strong>Civic Summer</strong> (classic & modern rock).
          </p>
          <p>
            He also shares guitar covers and original content on YouTube.
          </p>
        </div>
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="aspect-square bg-zinc-900 border border-zinc-700/60 rounded-lg overflow-hidden shadow-lg shadow-black/40">
            <img
              src="/patrick.jpg"
              alt="Patrick Seeman holding his guitar"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
