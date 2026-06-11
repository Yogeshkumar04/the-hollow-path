"use client";

import { clsx } from "clsx";
import { motion } from "framer-motion";
import { useState } from "react";
import type { Character, CharacterTimelineEvent } from "@/lib/content";

type InteractiveTimelineProps = {
  character: Character;
};

const typeLabels: Record<CharacterTimelineEvent["type"], string> = {
  memory: "Memory",
  combat: "Combat",
  betrayal: "Betrayal",
  revelation: "Revelation",
};

export function InteractiveTimeline({ character }: InteractiveTimelineProps) {
  const [activeId, setActiveId] = useState(character.timeline[0]?.id);
  const activeEvent =
    character.timeline.find((event) => event.id === activeId) ?? character.timeline[0];

  return (
    <section
      className="px-5 py-16 md:px-8 md:py-24"
      aria-labelledby="interactive-timeline-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-blood">
              Interactive timeline
            </p>
            <h2 id="interactive-timeline-title" className="mt-4 font-display text-5xl leading-none text-bone md:text-6xl">
              Events recovered out of order.
            </h2>
            <p className="mt-5 text-base leading-8 text-silver/74">
              Select a recovered event to inspect what the archive believes
              happened. The Path may disagree later.
            </p>
          </div>

          <div className="archive-border glass-panel rounded-lg p-5 md:p-7">
            <div className="relative">
              <svg
                aria-hidden="true"
                viewBox="0 0 680 150"
                className="absolute inset-x-0 top-8 hidden w-full md:block"
              >
                <path
                  data-svg-draw
                  d="M34 76 C164 18 250 126 378 72 C494 24 562 92 646 42"
                  fill="none"
                  stroke="rgba(185,192,201,0.18)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="7 10"
                />
              </svg>
              <div className="relative grid gap-3 md:grid-cols-3 md:gap-5">
                {character.timeline.map((event, index) => {
                  const selected = event.id === activeEvent.id;
                  return (
                    <button
                      key={event.id}
                      type="button"
                      onClick={() => setActiveId(event.id)}
                      className={clsx(
                        "group rounded-lg border bg-abyss/48 p-4 text-left transition hover:border-blood/50",
                        selected
                          ? "border-blood bg-blood/10"
                          : "border-bone/10",
                      )}
                      aria-pressed={selected}
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-blood">
                          {event.label}
                        </span>
                        <span
                          className={clsx(
                            "flex h-8 w-8 items-center justify-center rounded-full border border-bone/14 font-mono text-[0.62rem] text-bone",
                            selected && "bg-blood",
                          )}
                        >
                          {index + 1}
                        </span>
                      </span>
                      <span className="mt-4 block font-display text-2xl leading-7 text-bone">
                        {event.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.article
              key={activeEvent.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-6 rounded-md border border-bone/10 bg-bone/[0.035] p-5"
            >
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-gold">
                {typeLabels[activeEvent.type]}
              </p>
              <h3 className="mt-2 font-display text-3xl text-bone">
                {activeEvent.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-silver/76">
                {activeEvent.description}
              </p>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
