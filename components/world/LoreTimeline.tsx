"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { getWorldRegionById, loreTimeline } from "@/lib/content";

export function LoreTimeline() {
  const [activeId, setActiveId] = useState(loreTimeline[loreTimeline.length - 1].id);
  const activeEvent =
    loreTimeline.find((event) => event.id === activeId) ??
    loreTimeline[loreTimeline.length - 1];
  const activeRegion = getWorldRegionById(activeEvent.regionId);

  return (
    <section className="px-5 py-20 md:px-8 md:py-28" aria-labelledby="lore-timeline-title">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-blood">
              Lore timeline
            </p>
            <h2 id="lore-timeline-title" className="mt-4 font-display text-5xl leading-none text-bone md:text-6xl">
              History is the oldest route.
            </h2>
            <p className="mt-5 text-base leading-8 text-silver/74">
              Move through eras to see how roads, kingdoms, and memory systems
              made the Hollow World hostile to certainty.
            </p>

            <motion.article
              key={activeEvent.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34 }}
              className="archive-border glass-panel mt-8 rounded-lg p-5"
            >
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.24em] text-gold">
                {activeEvent.era} / {activeRegion?.name}
              </p>
              <h3 className="mt-3 font-display text-3xl leading-8 text-bone">
                {activeEvent.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-silver/74">
                {activeEvent.description}
              </p>
              <p className="mt-4 border-t border-bone/10 pt-4 text-sm leading-7 text-bone/82">
                {activeEvent.consequence}
              </p>
            </motion.article>
          </div>

          <ol className="relative grid gap-5 border-l border-bone/12 pl-6 md:pl-10">
            {loreTimeline.map((event) => {
              const selected = event.id === activeId;
              const region = getWorldRegionById(event.regionId);
              return (
                <li key={event.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.18rem] top-7 h-4 w-4 rounded-full border border-blood bg-abyss shadow-ritual md:-left-[2.68rem]"
                  />
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveId(event.id)}
                    className="archive-border glass-panel w-full rounded-lg p-5 text-left transition hover:border-blood/50 aria-pressed:border-blood aria-pressed:bg-blood/10"
                  >
                    <span className="block font-mono text-[0.66rem] uppercase tracking-[0.24em] text-blood">
                      {event.era}
                    </span>
                    <span className="mt-3 block font-display text-3xl leading-8 text-bone">
                      {event.title}
                    </span>
                    <span className="mt-3 block text-sm leading-6 text-silver/62">
                      {region?.name} / {event.consequence}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
