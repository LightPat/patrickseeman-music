export default function Hero() {
  return (
    <section className="relative isolate py-12 sm:py-28 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[radial-gradient(ellipse_70%_70%_at_50%_35%,rgba(20,184,166,0.20)_0%,rgba(20,184,166,0.08)_45%,transparent_80%)] sm:bg-[radial-gradient(ellipse_50%_65%_at_50%_50%,rgba(20,184,166,0.10)_0%,rgba(20,184,166,0.04)_45%,transparent_80%)]"
      />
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
