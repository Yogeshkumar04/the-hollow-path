import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeading } from "@/components/SectionHeading";
import { arcs } from "@/lib/content";

export function ArcTimeline() {
  return (
    <AnimatedSection
      id="timeline"
      className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Arc timeline"
              title="The story does not advance. It descends."
              body="Each arc exposes a wider geography and a narrower self. Spoilers remain sealed, but the shape of the damage is visible."
            />
          </div>

          <ol className="relative grid gap-5 border-l border-bone/12 pl-6 md:pl-10">
            {arcs.map((arc) => (
              <li key={arc.number} data-gsap-reveal className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.18rem] top-7 h-4 w-4 rounded-full border border-blood bg-abyss shadow-ritual md:-left-[2.68rem]"
                />
                <article className="archive-border glass-panel rounded-lg p-6 transition hover:border-silver/35">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.25em] text-blood">
                      {arc.number}
                    </p>
                    <span className="rounded-full border border-bone/12 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-silver/62">
                      {arc.status}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl leading-8 text-bone md:text-4xl md:leading-10">
                    {arc.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-silver/74">{arc.detail}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </AnimatedSection>
  );
}
