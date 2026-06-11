import { AnimatedSection } from "@/components/AnimatedSection";
import { ButtonLink } from "@/components/ButtonLink";

export function CTASection() {
  return (
    <AnimatedSection
      id="cta"
      className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_45%,rgba(179,38,46,0.19),transparent_34rem)]" />
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.42em] text-blood">
          The archive is open
        </p>
        <h2 className="mt-5 font-display text-5xl leading-[0.9] text-bone md:text-8xl">
          Every path takes something.
        </h2>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-silver/78">
          Begin with the first chapter, study the world, or join the archive
          before the next record is recovered.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/chapters/summoning-rain">Read Chapter One</ButtonLink>
          <ButtonLink href="/world" variant="secondary">
            Open the Map
          </ButtonLink>
        </div>
      </div>
    </AnimatedSection>
  );
}
