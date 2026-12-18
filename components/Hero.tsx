export default function Hero() {
  return (
    <section className="py-20 sm:py-28 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-rose-900/10 pointer-events-none" />
      <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-4 bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
        Patrick Seeman
      </h1>
      <p className="text-xl sm:text-2xl text-zinc-300 mb-8">
        Cleveland / Akron Guitarist
      </p>
      <a
        href="#shows"
        className="inline-block bg-accent hover:bg-rose-600 text-white font-semibold px-8 py-3 rounded-full transition-all shadow-lg shadow-accent/20 hover:shadow-accent/40"
      >
        Upcoming Shows
      </a>
    </section>
  );
}
