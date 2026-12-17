export default function Hero() {
  return (
    <section className="py-20 sm:py-28 text-center">
      <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-4">
        Patrick Seeman
      </h1>
      <p className="text-xl sm:text-2xl text-zinc-400 mb-8">
        Cleveland / Akron Guitarist
      </p>
      <a
        href="#shows"
        className="inline-block bg-accent hover:bg-rose-700 text-white font-semibold px-8 py-3 rounded-full transition-colors"
      >
        Upcoming Shows
      </a>
    </section>
  );
}
