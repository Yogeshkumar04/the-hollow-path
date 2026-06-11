import type { Character } from "@/lib/content";

type ArcEvolutionProps = {
  character: Character;
};

export function ArcEvolution({ character }: ArcEvolutionProps) {
  return (
    <section className="px-5 py-16 md:px-8 md:py-24" aria-labelledby="arc-evolution-title">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.34em] text-blood">
            Arc evolution
          </p>
          <h2 id="arc-evolution-title" className="mt-4 font-display text-5xl leading-none text-bone md:text-6xl">
            The record changes with the route.
          </h2>
        </div>

        <ol className="grid gap-5 lg:grid-cols-3">
          {character.arcEvolution.map((arc) => (
            <li key={`${arc.arc}-${arc.state}`} data-gsap-reveal>
              <article className="archive-border glass-panel h-full rounded-lg p-6">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-blood">
                  {arc.arc}
                </p>
                <h3 className="mt-3 font-display text-3xl leading-8 text-bone">
                  {arc.title}
                </h3>
                <p className="mt-4 inline-flex rounded-full border border-bone/10 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-gold">
                  {arc.state}
                </p>
                <p className="mt-5 text-base leading-7 text-silver/74">{arc.change}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
