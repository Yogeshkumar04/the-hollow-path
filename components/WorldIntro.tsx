import Image from "next/image";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading";
import { regions } from "@/lib/content";

export function WorldIntro() {
  return (
    <AnimatedSection
      id="world"
      className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32"
    >
      <div className="absolute inset-x-0 top-1/3 -z-10 h-80 bg-radial-blood opacity-70 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
          <SectionHeading
            eyebrow="World introduction"
            title="A map is not a promise. It is a warning."
            body="The Hollow Path reveals geography in fragments. Regions sharpen when approached, names shift under pressure, and the safest route is usually the one that has already eaten someone."
          />
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <ButtonLink href="/world" variant="secondary">
              Explore the World
            </ButtonLink>
            <ButtonLink href="#timeline" variant="ghost">
              View Arcs
            </ButtonLink>
          </div>
        </div>

        <div
          data-gsap-reveal
          className="archive-border noise-overlay relative mt-12 overflow-hidden rounded-lg bg-charcoal shadow-moon"
        >
          <div className="relative aspect-[16/10] min-h-[28rem]">
            <Image
              src="/assets/hollow-map.png"
              alt="A dark fantasy world map with mountains, drowned cities, citadels, and broken red routes."
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent,rgba(5,5,7,0.35)_72%,rgba(5,5,7,0.86))]" />

            {regions.map((region) => (
              <a
                key={region.id}
                href={`#${region.id}`}
                className="group absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-3"
                style={{ left: `${region.x}%`, top: `${region.y}%` }}
                aria-label={`${region.name}: ${region.danger}`}
              >
                <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-blood/70 bg-abyss/70 shadow-ritual backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-blood" />
                  <span className="absolute inset-0 rounded-full border border-blood/40 opacity-0 transition group-hover:scale-150 group-hover:opacity-100" />
                </span>
                <span className="hidden max-w-48 rounded-md border border-bone/12 bg-abyss/88 px-3 py-2 text-left backdrop-blur md:block">
                  <span className="block font-display text-lg leading-5 text-bone">
                    {region.name}
                  </span>
                  <span className="mt-1 block font-mono text-[0.6rem] uppercase tracking-[0.18em] text-blood">
                    {region.danger}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {regions.map((region) => (
            <article
              key={region.id}
              id={region.id}
              data-gsap-reveal
              className="archive-border glass-panel rounded-lg p-5"
            >
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-gold">
                {region.coordinates}
              </p>
              <h3 className="mt-3 font-display text-2xl text-bone">{region.name}</h3>
              <p className="mt-3 text-sm leading-6 text-silver/72">{region.description}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
