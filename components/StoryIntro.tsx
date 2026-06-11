import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeading } from "@/components/SectionHeading";
import { storyBeats } from "@/lib/content";

export function StoryIntro() {
  return (
    <AnimatedSection
      id="story"
      className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32"
      aria-labelledby="story-title"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bone/20 to-transparent" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="story-title"
              eyebrow="Story introduction"
              title="The world opens like a wound."
              body="THE HOLLOW PATH begins with the clean terror of arrival: a stranger in a hostile world, a road that knows his missing name, and companions whose secrets are more dangerous than monsters."
            />
          </div>

          <div className="grid gap-5">
            {storyBeats.map((beat, index) => (
              <article
                key={beat.title}
                data-gsap-reveal
                className="archive-border glass-panel rounded-lg p-6 md:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-blood">
                    {beat.eyebrow}
                  </p>
                  <span className="font-mono text-xs text-silver/45">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-3xl leading-8 text-bone md:text-4xl md:leading-10">
                  {beat.title}
                </h3>
                <p className="mt-5 text-base leading-8 text-silver/78">{beat.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
