export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-12 border-t border-zinc-800 text-center text-zinc-500 text-sm">
      <p>
        <a href="mailto:music@patrickseeman.com" className="hover:text-zinc-300">
          music@patrickseeman.com
        </a>
      </p>
      <p className="mt-2">© {year} Patrick Seeman. All rights reserved.</p>
    </footer>
  );
}
