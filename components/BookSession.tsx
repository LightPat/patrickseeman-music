export default function BookSession() {
  return (
    <section className="py-12 text-center border-t border-zinc-800/60">
      <a
        href="mailto:music@patrickseeman.com"
        className="inline-block bg-accent hover:bg-accent/90 text-zinc-950 font-semibold px-8 py-3.5 rounded-lg transition-colors text-lg shadow-lg shadow-accent/20"
      >
        Book a session
      </a>
      <p className="mt-3 text-sm text-zinc-400">
        or email me at{' '}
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
