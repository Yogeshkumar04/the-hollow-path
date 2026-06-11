import Link from "next/link";
import { navItems } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-bone/10 px-5 py-10 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Link href="/" className="font-display text-2xl tracking-[0.2em] text-bone">
            THE HOLLOW PATH
          </Link>
          <p className="mt-4 max-w-xl text-sm leading-7 text-silver/62">
            A dark isekai anime experience about survival, memory, and the
            terrible generosity of roads that appear when hope runs thin.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-3 md:justify-end">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-bone/10 px-3 py-2 text-xs uppercase tracking-[0.18em] text-silver/66 transition hover:border-bone/25 hover:text-bone"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
