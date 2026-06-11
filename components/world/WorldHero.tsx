import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";

export function WorldHero() {
  return (
    <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden px-5 pb-14 pt-28 md:px-8 md:pb-20 md:pt-36">
      <Image
        src="/assets/hollow-map.png"
        alt="The Hollow World map showing mountain kingdoms, sunken cities, citadels, and broken red routes."
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,5,7,0.96),rgba(5,5,7,0.76)_42%,rgba(5,5,7,0.34)_78%),linear-gradient(180deg,rgba(5,5,7,0.28),rgba(5,5,7,0.96))]" />
      <div className="noise-overlay absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[0.9fr_0.62fr] lg:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.38em] text-blood">
            Hollow World Archive
          </p>
          <h1 className="mt-5 max-w-5xl font-display text-7xl leading-[0.82] text-bone md:text-8xl lg:text-9xl">
            Explore the world that remembers you.
          </h1>
          <p className="mt-7 max-w-3xl text-xl leading-9 text-silver/78">
            Trace fractured routes, open region records, descend through floors,
            compare kingdoms, and recover secrets the map refuses to name.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#interactive-map">Open the Map</ButtonLink>
            <ButtonLink href="#hidden-secrets" variant="secondary">
              Recover Secrets
            </ButtonLink>
          </div>
        </div>

        <aside className="archive-border glass-panel max-w-md rounded-lg p-5 lg:justify-self-end">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-gold">
            Cartographer warning
          </p>
          <p className="mt-4 font-display text-2xl leading-8 text-bone">
            The map is accurate only while it believes you are afraid of it.
          </p>
          <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-bone/10 pt-4 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-silver/62">
            <div>
              <dt>Regions</dt>
              <dd className="mt-1 text-bone">04</dd>
            </div>
            <div>
              <dt>Floors</dt>
              <dd className="mt-1 text-bone">04</dd>
            </div>
            <div>
              <dt>Secrets</dt>
              <dd className="mt-1 text-bone">06</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
