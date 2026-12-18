export default function About() {
  return (
    <section id="about" className="py-16 border-t border-zinc-800">
      <h2 className="text-3xl font-bold mb-6">About</h2>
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
          <div className="aspect-square bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden flex items-center justify-center text-zinc-500 text-sm text-center p-4">
            {/* Replace this placeholder by adding public/patrick.jpg */}
            <div>
              <p className="font-medium text-zinc-400 mb-1">Photo coming soon</p>
              <p className="text-xs">Add <code className="bg-zinc-800 px-1 rounded">public/patrick.jpg</code></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
