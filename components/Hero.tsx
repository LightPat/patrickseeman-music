export default function Hero() {
  return (
    <section className="relative py-20 sm:py-28 text-center overflow-hidden">
      {/* Spotlight from bottom center, fading upward and outward */}
      <div className="absolute inset-0 -z-10 pointer-events-none bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,_var(--tw-gradient-stops))] from-accent/25 via-accent/10 to-transparent" />

      <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-4 bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
        Patrick Seeman
      </h1>
      <p className="text-xl sm:text-2xl text-zinc-300 mb-8">
        Cleveland / Akron Guitarist
      </p>
      <a
        href="#shows"
        className="inline-block bg-accent hover:bg-teal-500 text-white font-semibold px-8 py-3 rounded-full transition-all shadow-lg shadow-accent/25 hover:shadow-accent/40"
      >
        Upcoming Shows
      </a>
    </section>
  );
}
