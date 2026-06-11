import { AnimatedSection } from "@/components/AnimatedSection";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading";
import { echoStages } from "@/lib/content";

export function EchoPowerPreview() {
  return (
    <AnimatedSection
      id="echo"
      className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-24 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full border border-blood/15 bg-radial-blood blur-xl"
      />
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Echo power preview"
          title="Power does not grow. It hollows."
          body="Echo is the language of survival in this world. Each evolution unlocks force, perception, or impossible movement by removing something human enough to miss."
          align="center"
        />

        <div className="relative mt-16 grid gap-5 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-1/2 hidden h-px bg-gradient-to-r from-transparent via-blood/55 to-transparent lg:block"
          />
          {echoStages.map((stage) => (
            <article
              key={stage.stage}
              data-gsap-reveal
              className="archive-border glass-panel relative rounded-lg p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-blood/50 bg-abyss font-display text-2xl text-bone shadow-ritual">
                  {stage.stage}
                </span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-blood">
                  Cost: {stage.cost}
                </span>
              </div>
              <h3 className="mt-7 font-display text-3xl leading-8 text-bone">
                {stage.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-silver/72">{stage.description}</p>
            </article>
          ))}
        </div>

        <div
          data-gsap-reveal
          className="mx-auto mt-10 max-w-3xl rounded-lg border border-blood/28 bg-blood/[0.07] p-6 text-center"
        >
          <p className="font-display text-2xl leading-8 text-bone">
            Rule zero: an Echo cannot be used without leaving evidence inside
            the self.
          </p>
          <div className="mt-6">
            <ButtonLink href="#timeline">Follow the Damage</ButtonLink>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
