export default function BookSession() {
  return (
    <section className="py-8 sm:py-12 text-center border-t border-zinc-800/60">
      <a
        href="mailto:music@patrickseeman.com"
        className="inline-block bg-accent hover:bg-teal-500 text-white font-semibold px-8 py-3 rounded-full transition-all shadow-lg shadow-accent/25 hover:shadow-accent/40 text-lg"
      >
        Book a session
      </a>
      <p className="mt-3 text-sm text-zinc-400">
        <a
          href="mailto:music@patrickseeman.com"
          className="text-accent hover:underline"
        >
          music@patrickseeman.com
        </a>
      </p>
    </section>
  );
}
